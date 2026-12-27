import { useCallback, useState } from 'react';
import type { RouteId, Speed, TrainId } from '../lib/content';

interface Saved {
  train: TrainId;
  /** The train that couples on in the adventures for two. */
  friend: TrainId | null;
  speed: Speed;
  /** Adventures finished; each earns its golden star once. */
  stars: string[];
  /** Listen for spoken words; a grown-up switches this on. */
  mic: boolean;
}

const KEY = 'shinkansen-adventure.v1';
const FRESH: Saved = { train: 'e5', friend: null, speed: 'normal', stars: [], mic: false };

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
    friendId: saved.friend,
    mic: saved.mic,
    setMic: useCallback((mic: boolean) => update(() => ({ mic })), [update]),
    setSpeed: useCallback((speed: Speed) => update(() => ({ speed })), [update]),
    setTrain: useCallback((train: TrainId) => update(() => ({ train })), [update]),
    setPair: useCallback((train: TrainId, friend: TrainId) => update(() => ({ train, friend })), [update]),
    earnStar: useCallback(
      (route: RouteId) => update(({ stars }) => ({ stars: stars.includes(route) ? stars : [...stars, route] })),
      [update],
    ),
  };
}
