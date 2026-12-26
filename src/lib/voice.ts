/**
 * Optional speech recognition. It only ever helps: every gate works by touch.
 * Off until a grown-up switches it on, because browsers may send what they hear
 * to their maker's servers to recognise it.
 */
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start(): void;
  abort(): void;
}

const scope = window as unknown as Record<string, (new () => Recognition) | undefined>;
const Recognizer = scope.SpeechRecognition ?? scope.webkitSpeechRecognition;

export const voiceAvailable = Recognizer !== undefined;

export const matches = (transcript: string, heard: string[]) =>
  transcript.toLowerCase().split(/[^a-z]+/).some((word) => heard.includes(word));

/** Listens until stopped or a word is heard. `onRefused` means there is no permission or no service. */
export function listenFor(heard: string[], onHeard: () => void, onRefused: () => void) {
  if (!Recognizer) return () => {};
  const recognition = new Recognizer();
  recognition.lang = 'en-US';
  recognition.interimResults = true;
  recognition.maxAlternatives = 5;
  let active = true;
  let timer = 0;
  const stop = () => {
    active = false;
    clearTimeout(timer);
    recognition.onresult = recognition.onend = recognition.onerror = null;
    try {
      recognition.abort();
    } catch {
      // It was not running.
    }
  };
  const start = () => {
    try {
      recognition.start();
    } catch {
      // Already running, or refused; onerror reports the reason.
    }
  };
  recognition.onresult = ({ results }) => {
    const said = Array.from(results).flatMap((r) => Array.from(r)).some((a) => matches(a.transcript, heard));
    if (!said || !active) return;
    stop();
    onHeard();
  };
  recognition.onerror = ({ error }) => {
    if (error !== 'not-allowed' && error !== 'service-not-allowed' && error !== 'audio-capture') return;
    stop();
    onRefused();
  };
  // Recognition ends by itself after a silence.
  recognition.onend = () => {
    if (active) timer = window.setTimeout(start, 300);
  };
  start();
  return stop;
}
