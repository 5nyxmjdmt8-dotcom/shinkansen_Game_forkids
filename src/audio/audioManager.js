/**
 * Audio Manager: Natural CLOVA Voice Packs + Mom/Dad Custom Voices + Web Audio SFX
 * Uses relative `./audio/voices/...` paths so both Vite dev, GitHub Pages, Vercel, and SW offline cache work seamlessly!
 */

export const VOICE_CATALOG = {
  ko: [
    {
      id: 'kyuri',
      name: '규리 선생님',
      desc: '또렷하고 차분한 아나운서 여성 목소리 (추천 · 발음 가장 안정적)',
      emoji: '🎀',
    },
    {
      id: 'mijin',
      name: '미진 선생님',
      desc: '깔끔하고 경쾌한 표준 여성 목소리',
      emoji: '🌷',
    },
    {
      id: 'ara',
      name: '아라 선생님',
      desc: '밝고 다정한 유치원 선생님 목소리',
      emoji: '🌼',
    },
  ],
  en: [
    {
      id: 'danna',
      name: '안나 (Anna)',
      desc: '밝고 친근한 어린이 친화 원어민 목소리 (추천)',
      emoji: '⭐',
    },
    {
      id: 'clara',
      name: '클라라 (Clara)',
      desc: '차분하고 정확한 원어민 선생님 목소리',
      emoji: '🌟',
    },
  ],
};

export class AudioManager {
  constructor(recorder) {
    this.ctx = null;
    this.muted = false;
    this.playToken = 0;
    this.currentAudio = null;
    this.recorder = recorder || null;

    try {
      this.koVoice = localStorage.getItem('trainGame_koVoice_v2') || 'kyuri';
      this.enVoice = localStorage.getItem('trainGame_enVoice') || 'danna';
    } catch (_) {
      this.koVoice = 'kyuri';
      this.enVoice = 'danna';
    }
    if (!VOICE_CATALOG.ko.some((v) => v.id === this.koVoice)) this.koVoice = 'kyuri';
    if (!VOICE_CATALOG.en.some((v) => v.id === this.enVoice)) this.enVoice = 'danna';
  }

  setVoice(lang, voiceId) {
    if (lang === 'ko') {
      this.koVoice = voiceId;
      try { localStorage.setItem('trainGame_koVoice_v2', voiceId); } catch (_) {}
    } else {
      this.enVoice = voiceId;
      try { localStorage.setItem('trainGame_enVoice', voiceId); } catch (_) {}
    }
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    this._ensureCtx();
  }

  setMuted(flag) {
    this.muted = !!flag;
    if (this.muted) this.cancelSpeech();
  }

  cancelSpeech() {
    this.playToken++;
    this._stopActiveAudioOnly();
  }

  _stopActiveAudioOnly() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (_) {}
      this.currentAudio = null;
    }
  }

  playVoicePreview(voiceId) {
    const token = ++this.playToken;
    this._stopActiveAudioOnly();
    if (this.muted) return Promise.resolve();
    return this._playUrl(`./audio/voices/${voiceId}/preview.mp3`, token);
  }

  playCustomDirect(customKey) {
    const token = ++this.playToken;
    this._stopActiveAudioOnly();
    if (this.muted || !this.recorder) return Promise.resolve();
    const url = this.recorder.getRawUrl(customKey);
    if (!url) return Promise.resolve();
    return this._playUrl(url, token);
  }

  playClip(clipId, lang = 'ko', tokenOverride, customKey) {
    const token = tokenOverride !== undefined ? tokenOverride : ++this.playToken;
    if (this.muted || (!clipId && !customKey)) return Promise.resolve();
    if (tokenOverride === undefined) this._stopActiveAudioOnly();

    if (customKey && this.recorder) {
      const customUrl = this.recorder.getPlayableUrl(customKey);
      if (customUrl) return this._playUrl(customUrl, token);
    }

    const isEn = (lang || 'ko').toLowerCase().startsWith('en');
    const voiceId = isEn ? this.enVoice : this.koVoice;
    return this._playUrl(`./audio/voices/${voiceId}/${clipId}.mp3`, token);
  }

  playNumberWithPause(numLabel) {
    const customKey = `custom_num_${numLabel}`;
    if (this.recorder && this.recorder.getPlayableUrl(customKey)) {
      return this.playClip(null, 'ko', undefined, customKey);
    }
    return this.playClipSequence([
      { clipId: `cnt_${numLabel}`, lang: 'ko', pauseMs: 1000 },
      { clipId: `sino_${numLabel}`, lang: 'ko', pauseMs: 0 },
    ]);
  }

  _playUrl(src, token) {
    return new Promise((resolve) => {
      if (token !== this.playToken || this.muted) return resolve();
      let settled = false;
      const el = new Audio(src);
      el.preload = 'auto';
      el.volume = 1.0;
      this.currentAudio = el;

      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (this.currentAudio === el) this.currentAudio = null;
        resolve();
      };

      el.addEventListener('ended', done, { once: true });
      el.addEventListener('error', done, { once: true });

      const timer = setTimeout(done, 9000);
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(done);
    });
  }

  async playClipSequence(items) {
    const token = ++this.playToken;
    this._stopActiveAudioOnly();
    if (this.muted || !items || !items.length) return;

    for (const it of items) {
      if (token !== this.playToken || this.muted) return;
      await this.playClip(it.clipId, it.lang || 'ko', token, it.customKey);
      if (it.pauseMs && token === this.playToken && !this.muted) {
        await new Promise((r) => setTimeout(r, it.pauseMs));
      }
    }
  }

  _playTone(freq, startOffset = 0, duration = 0.12, type = 'sine', gainPeak = 0.14, endFreq) {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playButtonClick() {
    this._playTone(580, 0, 0.07, 'sine', 0.12, 760);
  }

  playTrackTick(progress01) {
    const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
    const idx = Math.min(scale.length - 1, Math.floor((progress01 || 0) * scale.length));
    this._playTone(scale[idx], 0, 0.09, 'triangle', 0.1);
  }

  playStrokeDone(strokeIndex) {
    const base = 523.25 * Math.pow(1.06, strokeIndex || 0);
    this._playTone(base, 0, 0.14, 'triangle', 0.15);
    this._playTone(base * 1.25, 0.08, 0.18, 'triangle', 0.15);
    this._playTone(base * 1.5, 0.16, 0.24, 'sine', 0.17);
  }

  playTrainDeparture(trainGroup) {
    if (trainGroup === 'subway') {
      [
        { f: 783.99, t: 0.0, d: 0.15 },
        { f: 659.25, t: 0.14, d: 0.15 },
        { f: 523.25, t: 0.28, d: 0.18 },
        { f: 659.25, t: 0.44, d: 0.24 },
      ].forEach((n) => this._playTone(n.f, n.t, n.d, 'sine', 0.13));
      return;
    }
    [
      { f: 659.25, t: 0.0, d: 0.14 },
      { f: 783.99, t: 0.12, d: 0.14 },
      { f: 987.77, t: 0.24, d: 0.14 },
      { f: 1318.51, t: 0.36, d: 0.28 },
    ].forEach((n) => this._playTone(n.f, n.t, n.d, 'sine', 0.12));
    this._playTone(392.0, 0.62, 0.26, 'triangle', 0.09);
    this._playTone(493.88, 0.62, 0.26, 'triangle', 0.07);
  }

  playGentleLullabyChime() {
    [
      { f: 523.25, t: 0.0, d: 0.45 },
      { f: 659.25, t: 0.28, d: 0.45 },
      { f: 783.99, t: 0.56, d: 0.5 },
      { f: 659.25, t: 0.92, d: 0.5 },
      { f: 523.25, t: 1.28, d: 0.85 },
    ].forEach((n) => this._playTone(n.f, n.t, n.d, 'sine', 0.11));
  }

  playTrainWhoosh(durationSec = 1.4) {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const dur = Math.max(0.6, durationSec);
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.36;

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    const now = ctx.currentTime;
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.exponentialRampToValueAtTime(920, now + dur * 0.45);
    filter.frequency.exponentialRampToValueAtTime(340, now + dur);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + dur * 0.2);
    gain.gain.linearRampToValueAtTime(0.07, now + dur * 0.75);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.05);
  }

  playSuccessFanfare() {
    [
      { f: 523.25, t: 0.0, d: 0.14 },
      { f: 659.25, t: 0.11, d: 0.14 },
      { f: 783.99, t: 0.22, d: 0.14 },
      { f: 1046.5, t: 0.34, d: 0.42 },
    ].forEach((n) => {
      this._playTone(n.f, n.t, n.d, 'triangle', 0.16);
      this._playTone(n.f * 0.5, n.t, n.d, 'sine', 0.07);
    });
  }

  playFruitPop(index) {
    const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5, 1174.66, 1318.51];
    const f = notes[index % notes.length];
    this._playTone(f, 0, 0.15, 'sine', 0.14, f * 1.06);
    this._playTone(f * 2, 0.02, 0.09, 'triangle', 0.05);
  }
}
