import { useSpeech } from '../../hooks/useSpeech';
import { sentences, wordsOf, type SentenceId, type Speed } from '../../lib/content';
import { speech } from '../../lib/speech';
import { RepeatIcon, SpeakerIcon, TurtleIcon, WordsIcon } from '../icons';

interface Props {
  sentence: SentenceId;
  speed: Speed;
  onSpeed: (speed: Speed) => void;
  showKorean?: boolean;
}

/** Shows a sentence like a station name board, with every way of listening to it. */
export function AudioPlayer({ sentence, speed, onSpeed, showKorean }: Props) {
  const now = useSpeech();
  const speaking = now.sentence === sentence;
  const words = wordsOf(sentence);
  const slow = speed === 'slow';

  const toggleSpeed = () => {
    const next = slow ? 'normal' : 'slow';
    onSpeed(next);
    void speech.say(sentence, next);
  };

  return (
    <section className="player" aria-label="듣기">
      <button className="round listen" data-active={speaking || undefined} onClick={() => speech.say(sentence, speed)} aria-label="다시 듣기">
        <SpeakerIcon />
      </button>
      <div className="board">
        <p className="board-text" lang="en">
          {words.map((word, i) => (
            <button
              key={i}
              className="word"
              data-active={speaking && (now.word === null || now.word === i) ? true : undefined}
              onClick={() => (words.length > 1 ? speech.sayWord(sentence, i) : speech.say(sentence, speed))}
            >
              {word}
            </button>
          ))}
        </p>
        {showKorean && <p className="board-ko" lang="ko">{sentences[sentence].ko}</p>}
        <div className="board-band" />
      </div>
      <div className="player-tools">
        <button className="round" onClick={() => speech.say(sentence, speed, 3)} aria-label="세 번 반복해서 듣기">
          <RepeatIcon />
        </button>
        {words.length > 1 && (
          <button className="round" onClick={() => speech.sayWords(sentence, speed)} aria-label="한 단어씩 듣기">
            <WordsIcon />
          </button>
        )}
        <button className="round" data-on={slow || undefined} aria-pressed={slow} onClick={toggleSpeed} aria-label="천천히 듣기">
          <TurtleIcon />
        </button>
      </div>
    </section>
  );
}
