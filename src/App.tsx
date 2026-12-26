import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { useProgress } from './hooks/useProgress';
import { journeys, stations, trains } from './lib/content';
import { unlockSfx } from './lib/sfx';
import { speech } from './lib/speech';
import { Complete } from './pages/Complete';
import { Home } from './pages/Home';
import { Journey } from './pages/Journey';
import { Station } from './pages/Station';
import { TrainSelection } from './pages/TrainSelection';

type Screen = 'home' | 'trains' | 'journey' | 'station' | 'complete';

const journey = journeys[0];
const station = stations.find((s) => s.letter === journey.station)!;
const phrases = [...journey.beats.map((b) => b.sentence), ...station.sentences];

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const progress = useProgress();
  const train = trains.find((t) => t.id === progress.trainId) ?? trains[0];

  const go = useCallback((next: Screen) => {
    speech.stop();
    setScreen(next);
  }, []);
  const goHome = useCallback(() => go('home'), [go]);
  const arrive = useCallback(() => go('station'), [go]);

  useEffect(() => {
    const unlock = () => {
      unlockSfx();
      speech.unlock();
    };
    // 'click' as well: Safari does not count every pointerdown as permission to play.
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('click', unlock, true);
    speech.preload([
      ...trains.map((t) => t.sentence),
      ...journey.beats.map((b) => b.sentence),
      station.letterSentence, station.wordSentence, ...station.sentences,
      station.mission.prompt, ...station.mission.counts, 'great_job',
    ]);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('click', unlock, true);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" style={{ '--accent': train.accent, '--accent-dark': train.accentDark } as CSSProperties}>
        <AnimatePresence mode="wait">
          <motion.div key={screen} className="screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {screen === 'home' && (
              <Home train={train} stars={progress.stars.length} onPlay={() => go('journey')} onTrains={() => go('trains')} />
            )}
            {screen === 'trains' && (
              <TrainSelection selected={train.id} speed={progress.speed} onSelect={progress.setTrain} onHome={goHome} onPlay={() => go('journey')} />
            )}
            {screen === 'journey' && (
              <Journey journey={journey} train={train.id} speed={progress.speed} onSpeed={progress.setSpeed} onHome={goHome} onArrive={arrive} />
            )}
            {screen === 'station' && (
              <Station
                station={station}
                train={train.id}
                speed={progress.speed}
                onSpeed={progress.setSpeed}
                onHome={goHome}
                onDone={() => {
                  progress.earnStar(station.letter);
                  go('complete');
                }}
              />
            )}
            {screen === 'complete' && (
              <Complete letter={station.letter} phrases={phrases} speed={progress.speed} onAgain={() => go('journey')} onHome={goHome} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
