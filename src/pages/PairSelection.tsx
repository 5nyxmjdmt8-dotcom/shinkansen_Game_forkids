import { useEffect, useState, type CSSProperties } from 'react';
import { reallyCouple, trains, type Speed, type TrainId } from '../lib/content';
import { sfx } from '../lib/sfx';
import { speech } from '../lib/speech';
import { BackIcon, LinkIcon, PlayIcon } from '../components/icons';
import { TrainFront, TrainSet } from '../components/Train/Train';

interface Props {
  train: TrainId;
  friend: TrainId;
  speed: Speed;
  onPair: (train: TrainId, friend: TrainId) => void;
  onBack: () => void;
  onPlay: () => void;
}

/** Two trains, nose to nose. Touch one of them, then the train that should stand there. */
export function PairSelection({ train, friend, speed, onPair, onBack, onPlay }: Props) {
  const [slot, setSlot] = useState<'friend' | 'train'>('friend');
  const pair = { train, friend };
  const other = slot === 'friend' ? 'train' : 'friend';
  useEffect(() => {
    void speech.say('pick_a_friend', speed);
    // Asked once, on opening.
  }, []);

  const choose = (id: TrainId) => {
    // The train from the other place changes places.
    const next = { ...pair, [slot]: id, ...(id === pair[other] ? { [other]: pair[slot] } : {}) };
    onPair(next.train, next.friend);
    sfx.clunk();
    void speech.say(trains.find((t) => t.id === id)!.sentence, speed);
  };

  return (
    <main className="pair-page">
      <button className="round corner-left" onClick={onBack} aria-label="탄 고르기로"><BackIcon /></button>
      <div className="pair-show" role="radiogroup" aria-label="바꿀 기차">
        {(['friend', 'train'] as const).map((place) => {
          const { id, model, ko, accent } = trains.find((t) => t.id === pair[place])!;
          return (
            <button key={place} className="pair-slot" role="radio" aria-checked={slot === place} data-slot={place} style={{ '--accent': accent } as CSSProperties} onClick={() => { sfx.tap(); setSlot(place); }}>
              <TrainSet trains={[id]} />
              <span lang="ko"><b>{model}</b> {ko} <small>{place === 'friend' ? '친구 기차' : '앞 기차'}</small></span>
            </button>
          );
        })}
      </div>
      <div className="pair-list" role="radiogroup" aria-label="연결할 신칸센 고르기">
        {trains.map(({ id, model, ko, accent }) => (
          <button key={id} className="pair-card" role="radio" aria-checked={id === pair[slot]} data-other={id === pair[other] || undefined} style={{ '--accent': accent } as CSSProperties} onClick={() => choose(id)} aria-label={`${model} ${ko}${reallyCouple(id, pair[other]) ? ', 진짜로 연결해서 달려요' : ''}`}>
            <TrainFront train={id} />
            <b>{model}</b>
            {reallyCouple(id, pair[other]) && <span className="pair-real"><LinkIcon /></span>}
          </button>
        ))}
      </div>
      <button className="play small" onClick={onPlay} aria-label="출발하기"><PlayIcon /></button>
    </main>
  );
}
