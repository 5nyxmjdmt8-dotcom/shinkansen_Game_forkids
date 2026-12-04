/**
 * Mom & Dad Custom Voice Recorder (MediaRecorder + IndexedDB)
 * Recordings persist permanently in browser IndexedDB across sessions & device restarts!
 */

const DB_NAME = 'TrainGameCustomVoicesDB';
const STORE_NAME = 'clips';
const DB_VER = 1;

export class VoiceRecorder {
  constructor() {
    this.db = null;
    this.urlCache = {};
    this.recordedKeys = new Set();
    this.mediaRecorder = null;
    this.activeStream = null;
    this.activeKey = null;
    this.chunks = [];
    this.isRecording = false;
    this.enabled = true;

    try {
      const saved = localStorage.getItem('trainGame_useCustomVoice');
      if (saved !== null) this.enabled = saved === 'true';
    } catch (_) {}
  }

  setEnabled(flag) {
    this.enabled = !!flag;
    try {
      localStorage.setItem('trainGame_useCustomVoice', String(this.enabled));
    } catch (_) {}
  }

  init() {
    return new Promise((resolve) => {
      if (!('indexedDB' in window)) return resolve();
      try {
        const req = indexedDB.open(DB_NAME, DB_VER);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = (ev) => {
          this.db = ev.target.result;
          this._loadAllIntoCache().then(resolve);
        };
        req.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  _loadAllIntoCache() {
    return new Promise((resolve) => {
      if (!this.db) return resolve();
      try {
        const tx = this.db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = (ev) => {
          const cursor = ev.target.result;
          if (cursor) {
            const key = cursor.key;
            const blob = cursor.value;
            if (blob instanceof Blob) {
              this.recordedKeys.add(key);
              this.urlCache[key] = URL.createObjectURL(blob);
            }
            cursor.continue();
          } else {
            resolve();
          }
        };
        cursorReq.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  hasCustom(key) {
    return this.recordedKeys.has(key);
  }

  getPlayableUrl(key) {
    if (!this.enabled) return null;
    return this.urlCache[key] || null;
  }

  getRawUrl(key) {
    return this.urlCache[key] || null;
  }

  isSupported() {
    return !!(
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia &&
      typeof window.MediaRecorder !== 'undefined'
    );
  }

  async startRecording(key) {
    if (!this.isSupported()) {
      return { ok: false, error: '이 브라우저에서는 마이크 녹음을 지원하지 않습니다.' };
    }
    if (this.isRecording) {
      await this.stopRecording();
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.activeStream = stream;
      this.activeKey = key;
      this.chunks = [];

      // Prioritize iOS Safari MP4/AAC cleanly alongside WebM Opus
      const mimeCandidates = [
        'audio/mp4',
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/ogg;codecs=opus',
      ];
      let options = {};
      for (const m of mimeCandidates) {
        if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) {
          options = { mimeType: m };
          break;
        }
      }

      const mr = new MediaRecorder(stream, options);
      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) this.chunks.push(ev.data);
      };
      mr.start();
      this.mediaRecorder = mr;
      this.isRecording = true;
      return { ok: true };
    } catch (_) {
      return {
        ok: false,
        error: '마이크 권한을 허용해 주세요! (iPad 설정 > Safari > 마이크 확인)',
      };
    }
  }

  stopRecording() {
    return new Promise((resolve) => {
      if (!this.isRecording || !this.mediaRecorder) {
        resolve({ ok: false });
        return;
      }
      const key = this.activeKey;
      const mr = this.mediaRecorder;
      mr.onstop = () => {
        const mime = mr.mimeType || 'audio/mp4';
        const blob = new Blob(this.chunks, { type: mime });
        this._releaseStream();
        this.isRecording = false;
        this.mediaRecorder = null;
        this.activeKey = null;

        if (blob.size < 200) {
          resolve({ ok: false });
          return;
        }

        if (this.urlCache[key]) {
          try { URL.revokeObjectURL(this.urlCache[key]); } catch (_) {}
        }
        this.urlCache[key] = URL.createObjectURL(blob);
        this.recordedKeys.add(key);

        this._saveBlob(key, blob).then(() => resolve({ ok: true, key }));
      };
      try {
        mr.stop();
      } catch (_) {
        this._releaseStream();
        this.isRecording = false;
        resolve({ ok: false });
      }
    });
  }

  _releaseStream() {
    if (this.activeStream) {
      this.activeStream.getTracks().forEach((t) => {
        try { t.stop(); } catch (_) {}
      });
      this.activeStream = null;
    }
  }

  _saveBlob(key, blob) {
    return new Promise((resolve) => {
      if (!this.db) return resolve();
      try {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(blob, key);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      } catch (_) {
        resolve();
      }
    });
  }

  deleteRecording(key) {
    if (this.urlCache[key]) {
      try { URL.revokeObjectURL(this.urlCache[key]); } catch (_) {}
      delete this.urlCache[key];
    }
    this.recordedKeys.delete(key);
    return new Promise((resolve) => {
      if (!this.db) return resolve();
      try {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(key);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      } catch (_) {
        resolve();
      }
    });
  }
}
