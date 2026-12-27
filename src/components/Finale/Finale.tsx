import { motion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { SentenceId } from '../../lib/content';
import { PRAISE, WELCOME } from '../../lib/praise';
import { sfx } from '../../lib/sfx';
import { speech } from '../../lib/speech';
import { Star } from '../art';
import { AgainIcon, ListIcon } from '../icons';

const COLORS = ['#ff5d6c', '#ffc933', '#4fc3f7', '#7ddc7a', '#c58cff'];
const STAMP_MS = 900;
/** Where the first fireworks go off by themselves, to show what the sky can do. */
const SHOW: [number, number, number][] = [[1700, 22, 26], [2300, 78, 22], [2900, 50, 16]];

interface Burst {
  id: number;
  left: string;
  top: string;
  color: string;
}

interface Props {
  onSay: (ids: SentenceId[]) => void;
  onAgain: () => void;
  /** To the pictures of all adventures. */
  onMore: () => void;
}

/** The party at Rainbow Station: a golden star, and fireworks wherever the child touches. */
export function Finale({ onSay, onAgain, onMore }: Props) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const count = useRef(0);
  const praise = useRef(0);

  const burst = (left: string, top: string) => {
    const id = count.current++;
    sfx.firework();
    setBursts((all) => [...all.slice(-7), { id, left, top, color: COLORS[id % COLORS.length] }]);
  };

  useEffect(() => {
    sfx.clapping();
    const timers = [
      setTimeout(() => sfx.stamp(), STAMP_MS),
      setTimeout(() => onSay(WELCOME), STAMP_MS + 500),
      ...SHOW.map(([at, left, top]) => setTimeout(() => burst(`${left}%`, `${top}%`), at)),
    ];
    return () => timers.forEach(clearTimeout);
    // Celebrate once, on arrival.
  }, [onSay]);

  const touch = (event: PointerEvent) => {
    burst(`${event.clientX}px`, `${event.clientY}px`);
    // Fireworks may come fast; praise waits for its turn.
    if (speech.getState().sentence === null) onSay([PRAISE[praise.current++ % PRAISE.length]]);
  };

  return (
    <section className="finale">
      <div className="finale-sky" onPointerDown={touch}>
        {bursts.map(({ id, left, top, color }) => (
          <div key={id} className="burst" style={{ left, top, color } as CSSProperties} onAnimationEnd={(e) => e.target === e.currentTarget && setBursts((all) => all.filter((b) => b.id !== id))}>
            {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--turn': `${(i * 360) / 14}deg` } as CSSProperties} />)}
          </div>
        ))}
      </div>
      <motion.div
        className="stamp"
        initial={{ scale: 5, opacity: 0, rotate: -30 }}
        animate={{ scale: 1, opacity: 1, rotate: -8 }}
        transition={{ delay: STAMP_MS / 1000 - 0.25, duration: 0.25, ease: 'easeIn' }}
      >
        <Star />
      </motion.div>
      <motion.button className="play again" onClick={onAgain} aria-label="다시 타기" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.4, type: 'spring' }}>
        <AgainIcon />
        <b lang="en">Play again</b>
      </motion.button>
      <motion.button className="round more" onClick={onMore} aria-label="다른 탄 고르기" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.7, type: 'spring' }}>
        <ListIcon />
      </motion.button>
    </section>
  );
}
