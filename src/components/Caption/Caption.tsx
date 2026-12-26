import { useSpeech } from '../../hooks/useSpeech';
import { sentences, type SentenceId, type Speed } from '../../lib/content';
import { speech } from '../../lib/speech';
import { SpeakerIcon } from '../icons';

/** The sentence of the moment on a station name board. Touch it to hear it again. */
export function Caption({ sentence, speed }: { sentence: SentenceId; speed: Speed }) {
  const speaking = useSpeech().sentence === sentence;
  return (
    <button className="caption board" data-active={speaking || undefined} onClick={() => speech.say(sentence, speed)} aria-label={`다시 듣기: ${sentences[sentence].text}`}>
      <span className="board-text" lang="en"><SpeakerIcon />{sentences[sentence].text}</span>
      <span className="board-band" />
    </button>
  );
}
