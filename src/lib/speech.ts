import { sentenceClip, wordClip, wordsOf, type SentenceId, type Speed } from './content';

export interface SpeechState {
  /** Sentence being spoken, or null when quiet. */
  sentence: SentenceId | null;
  /** Word being spoken in word-by-word playback, otherwise null. */
  word: number | null;
}

const QUIET: SpeechState = { sentence: null, word: null };
const SILENCE =
  'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
/** A clip that cannot play must never stop the journey. */
const CLIP_TIMEOUT_MS = 6000;
const FAILED_CLIP_MS = 900;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Plays the recorded English clips, one at a time.
 *
 * A single <audio> element is reused on purpose: iPad Safari only lets an
 * element play outside a tap once that same element has been started by a tap.
 */
class Speech {
  private element: HTMLAudioElement | null = null;
  private blobs = new Map<string, Promise<string>>();
  private ticket = 0;
  private finishClip: (() => void) | null = null;
  private paused = false;
  private unlocked = false;
  private state = QUIET;
  private listeners = new Set<() => void>();

  getState = () => this.state;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private setState(next: SpeechState) {
    this.state = next;
    this.listeners.forEach((listener) => listener());
  }

  private get audio() {
    return (this.element ??= new Audio());
  }

  /** Call from the first tap. */
  unlock() {
    if (this.unlocked || this.finishClip) return;
    this.unlocked = true;
    this.audio.src = SILENCE;
    this.audio.play().catch((error: DOMException) => {
      // AbortError only means real speech has already taken over, which is fine.
      if (error.name === 'NotAllowedError') this.unlocked = false;
    });
  }

  /** Download clips ahead of time so speech starts exactly on its cue. */
  preload(ids: SentenceId[], speeds: Speed[] = ['normal', 'slow']) {
    for (const id of ids) {
      for (const speed of speeds) void this.load(sentenceClip(id, speed));
      const words = wordsOf(id);
      if (words.length > 1) for (const word of words) void this.load(wordClip(word));
    }
  }

  private load(url: string) {
    let blob = this.blobs.get(url);
    if (!blob) {
      blob = fetch(url)
        .then((response) => {
          if (!response.ok) throw new Error(`${response.status} ${url}`);
          return response.blob();
        })
        .then((data) => URL.createObjectURL(data))
        .catch((error) => {
          console.warn('Audio clip unavailable', error);
          this.blobs.delete(url);
          return '';
        });
      this.blobs.set(url, blob);
    }
    return blob;
  }

  private async playClip(url: string, ticket: number) {
    const source = await this.load(url);
    if (ticket !== this.ticket) return;
    if (!source) return wait(FAILED_CLIP_MS);
    await new Promise<void>((resolve) => {
      const { audio } = this;
      let timer = 0;
      let finished = false;
      const finish = () => {
        // A late call must not touch the clip that is playing by then.
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        audio.onended = audio.onerror = null;
        this.finishClip = null;
        resolve();
      };
      const armTimeout = () => {
        timer = window.setTimeout(() => (this.paused ? armTimeout() : finish()), CLIP_TIMEOUT_MS);
      };
      this.finishClip = finish;
      audio.onended = finish;
      audio.onerror = finish;
      audio.src = source;
      armTimeout();
      if (!this.paused) audio.play().catch(() => window.setTimeout(finish, FAILED_CLIP_MS));
    });
  }

  private begin(sentence: SentenceId) {
    this.stop();
    this.setState({ sentence, word: null });
    return this.ticket;
  }

  private end(ticket: number) {
    if (ticket !== this.ticket) return false;
    this.setState(QUIET);
    return true;
  }

  /** Resolves true when spoken to the end, false when something else took over. */
  async say(id: SentenceId, speed: Speed, times = 1) {
    const ticket = this.begin(id);
    for (let i = 0; i < times && ticket === this.ticket; i++) {
      if (i > 0) await wait(650);
      if (ticket === this.ticket) await this.playClip(sentenceClip(id, speed), ticket);
    }
    return this.end(ticket);
  }

  /** Speaks several sentences as one stretch of speech; `getState` names the one being heard. */
  async sayAll(ids: SentenceId[], speed: Speed) {
    if (!ids.length) return true;
    const ticket = this.begin(ids[0]);
    for (const id of ids) {
      if (ticket !== this.ticket) return false;
      if (id !== this.state.sentence) this.setState({ sentence: id, word: null });
      await this.playClip(sentenceClip(id, speed), ticket);
      if (ticket === this.ticket) await wait(180);
    }
    return this.end(ticket);
  }

  /** Speaks each word on its own, then the whole sentence. */
  async sayWords(id: SentenceId, speed: Speed) {
    const ticket = this.begin(id);
    const words = wordsOf(id);
    for (let i = 0; i < words.length && ticket === this.ticket; i++) {
      this.setState({ sentence: id, word: i });
      await this.playClip(wordClip(words[i]), ticket);
      if (ticket === this.ticket) await wait(220);
    }
    if (ticket !== this.ticket) return false;
    this.setState({ sentence: id, word: null });
    await this.playClip(sentenceClip(id, speed), ticket);
    return this.end(ticket);
  }

  async sayWord(id: SentenceId, index: number) {
    const ticket = this.begin(id);
    this.setState({ sentence: id, word: index });
    await this.playClip(wordClip(wordsOf(id)[index]), ticket);
    return this.end(ticket);
  }

  stop() {
    this.ticket++;
    this.element?.pause();
    this.finishClip?.();
    if (this.state !== QUIET) this.setState(QUIET);
  }

  setPaused(paused: boolean) {
    if (this.paused === paused) return;
    this.paused = paused;
    if (!this.finishClip) return;
    if (paused) this.audio.pause();
    else this.audio.play().catch(() => this.finishClip?.());
  }
}

export const speech = new Speech();
