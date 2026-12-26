import { trains, type TrainId } from '../../lib/content';
import { TrainFront, TrainSide } from '../Train/Train';

export function TrainSelector({ selected, onSelect }: { selected: TrainId; onSelect: (id: TrainId) => void }) {
  return (
    <div className="train-list" role="radiogroup" aria-label="신칸센 고르기">
      {trains.map((train) => (
        <button
          key={train.id}
          className="train-card"
          role="radio"
          aria-checked={train.id === selected}
          style={{ '--accent': train.accent } as React.CSSProperties}
          onClick={() => onSelect(train.id)}
        >
          <TrainFront train={train.id} />
          <TrainSide train={train.id} />
          <span className="train-name">
            <b>{train.model}</b> {train.name} <small lang="ko">{train.ko}</small>
          </span>
        </button>
      ))}
    </div>
  );
}
