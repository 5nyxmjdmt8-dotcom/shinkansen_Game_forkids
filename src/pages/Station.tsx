import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { SentenceId, Speed, Station as StationData, TrainId } from '../lib/content';
import { speech } from '../lib/speech';
import { Apple, AppleTree, StationCat } from '../components/art';
import { AudioPlayer } from '../components/AudioPlayer/AudioPlayer';
import { HomeIcon, NextIcon } from '../components/icons';
import { AppleMission } from '../components/Mission/AppleMission';

type Step = 'letter' | 'see' | 'red' | 'mission';
const STEPS: Step[] = ['letter', 'see', 'red', 'mission'];

interface Props {
  station: StationData;
  train: TrainId;
  speed: Speed;
  onSpeed: (speed: Speed) => void;
  onHome: () => void;
  onDone: () => void;
}

export function Station({ station, train, speed, onSpeed, onHome, onDone }: Props) {
  const [step, setStep] = useState<Step>('letter');
  const opening: Record<Step, SentenceId> = {
    letter: station.wordSentence,
    see: station.sentences[0],
    red: station.sentences[1],
    mission: station.mission.prompt,
  };
  const [sentence, setSentence] = useState(opening.letter);

  useEffect(() => {
    let current = true;
    setSentence(opening[step]);
    const timer = setTimeout(async () => {
      if (step === 'letter' && !(await speech.say(station.letterSentence, speed))) return;
      if (current) void speech.say(opening[step], speed);
    }, 500);
    return () => {
      current = false;
      clearTimeout(timer);
    };
    // Only a new step speaks by itself; changing the speed is handled by the player.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const next = () => {
    speech.stop();
    setStep(STEPS[STEPS.indexOf(step) + 1]);
  };

  return (
    <main className="station">
      <button className="round corner-left" onClick={onHome} aria-label="처음으로"><HomeIcon /></button>
      <motion.div key={step} className={`station-stage step-${step}`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}>
        {step === 'letter' && (
          <div className="letter-pair">
            <button className="letter-sign" onClick={() => speech.say(station.letterSentence, speed)} aria-label={`Letter ${station.letter}`} lang="en">
              {station.letter}<span>{station.letter.toLowerCase()}</span>
              <i />
            </button>
            <button className="big-apple" onClick={() => speech.say(station.wordSentence, speed)} aria-label={station.word}><Apple /></button>
          </div>
        )}
        {step === 'see' && (
          <div className="see-apple">
            <StationCat className="see-cat" />
            <motion.div className="see-gaze" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.6 }} />
            <button onClick={() => speech.say(station.sentences[0], speed)} aria-label={station.word}><AppleTree /></button>
          </div>
        )}
        {step === 'red' && (
          <button className="big-apple shine" onClick={() => speech.say(station.sentences[1], speed)} aria-label={station.word}>
            <motion.div initial={{ filter: 'grayscale(1)' }} animate={{ filter: 'grayscale(0)' }} transition={{ delay: 0.6, duration: 1 }}><Apple /></motion.div>
          </button>
        )}
        {step === 'mission' && <AppleMission station={station} train={train} speed={speed} onSentence={setSentence} onDone={onDone} />}
      </motion.div>
      {step !== 'mission' && <button className="round go-next" onClick={next} aria-label="다음"><NextIcon /></button>}
      <AudioPlayer sentence={sentence} speed={speed} onSpeed={onSpeed} showKorean />
    </main>
  );
}
