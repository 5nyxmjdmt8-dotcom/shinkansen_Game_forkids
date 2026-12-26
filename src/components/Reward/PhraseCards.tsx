import { useSpeech } from '../../hooks/useSpeech';
import { sentences, type SentenceId, type Speed } from '../../lib/content';
import { speech } from '../../lib/speech';
import { SpeakerIcon } from '../icons';

/** Everything heard on the trip, ready to be heard again. */
export function PhraseCards({ ids, speed }: { ids: SentenceId[]; speed: Speed }) {
  const now = useSpeech();
  return (
    <ul className="phrases">
      {ids.map((id) => (
        <li key={id}>
          <button className="phrase" data-active={now.sentence === id || undefined} onClick={() => speech.say(id, speed)}>
            <SpeakerIcon />
            <span><b lang="en">{sentences[id].text}</b><small lang="ko">{sentences[id].ko}</small></span>
          </button>
        </li>
      ))}
    </ul>
  );
}
