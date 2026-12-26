import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { useProgress } from './hooks/useProgress';
import { sentences, trains, type SentenceId } from './lib/content';
import { unlockSfx } from './lib/sfx';
import { speech } from './lib/speech';
import { Home } from './pages/Home';
import { Journey } from './pages/Journey';
import { TrainSelection } from './pages/TrainSelection';

type Screen = 'home' | 'trains' | 'journey';

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  /** Counts rides, so "play again" starts a fresh one. */
  const [ride, setRide] = useState(0);
  const progress = useProgress();
  const train = trains.find((t) => t.id === progress.trainId) ?? trains[0];

  const go = useCallback((next: Screen) => {
    speech.stop();
    setScreen(next);
    if (next === 'journey') setRide((n) => n + 1);
  }, []);
  const goHome = useCallback(() => go('home'), [go]);
  const play = useCallback(() => go('journey'), [go]);

  useEffect(() => {
    const unlock = () => {
      unlockSfx();
      speech.unlock();
    };
    // 'click' as well: Safari does not count every pointerdown as permission to play.
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('click', unlock, true);
    speech.preload(Object.keys(sentences) as SentenceId[]);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('click', unlock, true);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" style={{ '--accent': train.accent, '--accent-dark': train.accentDark } as CSSProperties}>
        <AnimatePresence mode="wait">
          <motion.div key={`${screen}${ride}`} className="screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {screen === 'home' && (
              <Home train={train} stars={progress.stars.length} onPlay={play} onTrains={() => go('trains')} />
            )}
            {screen === 'trains' && (
              <TrainSelection selected={train.id} speed={progress.speed} onSelect={progress.setTrain} onHome={goHome} onPlay={play} />
            )}
            {screen === 'journey' && (
              <Journey
                train={train.id}
                speed={progress.speed}
                mic={progress.mic}
                starred={progress.stars.length > 0}
                onSpeed={progress.setSpeed}
                onMic={progress.setMic}
                onHome={goHome}
                onAgain={play}
                onStar={progress.earnStar}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
