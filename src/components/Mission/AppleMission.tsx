import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { SentenceId, Speed, Station, TrainId } from '../../lib/content';
import { sfx } from '../../lib/sfx';
import { speech } from '../../lib/speech';
import { Apple, AppleTree } from '../art';
import { TrainCar } from '../Train/Train';

/** Percent positions in the mission picture: on the tree, then in the wagon. */
const ON_TREE = [{ left: 8.5, top: 21 }, { left: 22.5, top: 14 }, { left: 18, top: 37 }];
const IN_WAGON = [{ left: 40.8, top: 62 }, { left: 49.2, top: 62 }, { left: 45, top: 49 }];

interface Props {
  station: Station;
  train: TrainId;
  speed: Speed;
  onSentence: (id: SentenceId) => void;
  onDone: () => void;
}

/** Tap the apples to load them. Every tap is answered in English; nothing can go wrong. */
export function AppleMission({ station, train, speed, onSentence, onDone }: Props) {
  const [loaded, setLoaded] = useState<number[]>([]);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const load = async (apple: number) => {
    if (loaded.includes(apple)) return;
    const next = [...loaded, apple];
    const sentence = station.mission.counts[next.length - 1];
    setLoaded(next);
    sfx.pop(next.length);
    onSentence(sentence);
    await speech.say(sentence, speed);
    if (next.length < ON_TREE.length) return;
    setTimeout(() => mounted.current && onDone(), 900);
  };

  return (
    <div className="mission">
      <AppleTree apples={false} className="mission-tree" />
      <div className="mission-train">
        <motion.div className="mission-wagon" animate={loaded.length ? { y: [0, 5, 0] } : {}} key={loaded.length} transition={{ delay: 0.55, duration: 0.3 }}>
          <svg viewBox="0 0 260 150">
            <path d="M14 62H246L232 122H28Z" fill="#c98a4c" />
            <path d="M18 80H242M23 101H237M80 62L84 122M130 62V122M180 62L176 122" stroke="#9c6632" strokeWidth="5" />
            <rect x="6" y="52" width="248" height="14" rx="6" fill="#dfa566" />
            {[62, 198].map((x) => (
              <g key={x}><circle cx={x} cy="132" r="17" fill="#2e3740" /><circle cx={x} cy="132" r="7" fill="#9aa6b1" /></g>
            ))}
          </svg>
        </motion.div>
        <TrainCar train={train} kind="lead" />
      </div>
      {ON_TREE.map((spot, i) => {
        const slot = loaded.indexOf(i);
        const place = slot < 0 ? spot : IN_WAGON[slot];
        return (
          <motion.button
            key={i}
            className="mission-apple"
            aria-label="Apple"
            disabled={slot >= 0}
            initial={false}
            animate={{ left: `${place.left}%`, top: `${place.top}%`, rotate: slot < 0 ? 0 : 360 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.6, 1] }}
            onClick={() => load(i)}
          >
            <Apple />
          </motion.button>
        );
      })}
    </div>
  );
}
