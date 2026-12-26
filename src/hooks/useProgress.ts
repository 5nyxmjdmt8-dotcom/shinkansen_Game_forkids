import { useCallback, useState } from 'react';
import type { Speed, TrainId } from '../lib/content';

interface Saved {
  train: TrainId;
  speed: Speed;
  /** Letters of the stations that have earned their star. */
  stars: string[];
}

const KEY = 'shinkansen-adventure.v1';
const FRESH: Saved = { train: 'e5', speed: 'normal', stars: [] };

function read(): Saved {
  try {
    return { ...FRESH, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return FRESH;
  }
}

export function useProgress() {
  const [saved, setSaved] = useState(read);

  const update = useCallback((change: (current: Saved) => Partial<Saved>) => {
    setSaved((current) => {
      const next = { ...current, ...change(current) };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // Private browsing: progress simply lasts for this visit.
      }
      return next;
    });
  }, []);

  return {
    stars: saved.stars,
    speed: saved.speed,
    trainId: saved.train,
    setSpeed: useCallback((speed: Speed) => update(() => ({ speed })), [update]),
    setTrain: useCallback((train: TrainId) => update(() => ({ train })), [update]),
    earnStar: useCallback(
      (letter: string) => update(({ stars }) => ({ stars: stars.includes(letter) ? stars : [...stars, letter] })),
      [update],
    ),
  };
}
