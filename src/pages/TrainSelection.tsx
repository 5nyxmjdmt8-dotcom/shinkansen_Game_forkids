import type { Speed, TrainId } from '../lib/content';
import { trains } from '../lib/content';
import { sfx } from '../lib/sfx';
import { speech } from '../lib/speech';
import { HomeIcon, PlayIcon } from '../components/icons';
import { TrainSelector } from '../components/TrainSelector/TrainSelector';

interface Props {
  selected: TrainId;
  speed: Speed;
  onSelect: (id: TrainId) => void;
  onHome: () => void;
  onPlay: () => void;
}

export function TrainSelection({ selected, speed, onSelect, onHome, onPlay }: Props) {
  const choose = (id: TrainId) => {
    onSelect(id);
    sfx.tap();
    void speech.say(trains.find((t) => t.id === id)!.sentence, speed);
  };
  return (
    <main className="trains-page">
      <button className="round corner-left" onClick={onHome} aria-label="처음으로"><HomeIcon /></button>
      <TrainSelector selected={selected} onSelect={choose} />
      <button className="play small" onClick={onPlay} aria-label="여행 시작"><PlayIcon /></button>
    </main>
  );
}
