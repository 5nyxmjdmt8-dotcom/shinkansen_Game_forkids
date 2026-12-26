import { motion } from 'framer-motion';
import { useEffect } from 'react';
import type { SentenceId, Speed } from '../lib/content';
import { sfx } from '../lib/sfx';
import { speech } from '../lib/speech';
import { Star, StationCat } from '../components/art';
import { AgainIcon, HomeIcon } from '../components/icons';
import { PhraseCards } from '../components/Reward/PhraseCards';

interface Props {
  letter: string;
  phrases: SentenceId[];
  speed: Speed;
  onAgain: () => void;
  onHome: () => void;
}

export function Complete({ letter, phrases, speed, onAgain, onHome }: Props) {
  useEffect(() => {
    sfx.star();
    const timer = setTimeout(() => speech.say('great_job', speed), 900);
    return () => clearTimeout(timer);
    // Celebrate once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <main className="complete">
      <section className="reward">
        <motion.div className="reward-star" initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 13 }}>
          <Star /><b>{letter}</b>
        </motion.div>
        <StationCat className="reward-cat" />
        <button className="reward-text" lang="en" onClick={() => speech.say('great_job', speed)}>Great job!</button>
        <div className="reward-actions">
          <button className="round" onClick={onHome} aria-label="처음으로"><HomeIcon /></button>
          <button className="round again" onClick={onAgain} aria-label="다시 여행하기"><AgainIcon /></button>
        </div>
      </section>
      <PhraseCards ids={phrases} speed={speed} />
    </main>
  );
}
