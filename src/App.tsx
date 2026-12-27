import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { useProgress } from './hooks/useProgress';
import { journey, partnerOf, sentences, trains, type RouteId, type SentenceId } from './lib/content';
import { unlockSfx } from './lib/sfx';
import { speech } from './lib/speech';
import { Episodes } from './pages/Episodes';
import { Home } from './pages/Home';
import { Journey } from './pages/Journey';
import { PairSelection } from './pages/PairSelection';
import { TrainSelection } from './pages/TrainSelection';

type Screen = 'home' | 'trains' | 'episodes' | 'pair' | 'journey';

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  /** Counts rides, so "play again" starts a fresh one. */
  const [ride, setRide] = useState(0);
  /** The adventure picked, or null to choose at the fork. */
  const [episode, setEpisode] = useState<RouteId | null>(null);
  const progress = useProgress();
  const train = trains.find((t) => t.id === progress.trainId) ?? trains[0];
  const friend = trains.find((t) => t.id === progress.friendId && t.id !== train.id)?.id ?? partnerOf(train.id);

  const go = useCallback((next: Screen) => {
    speech.stop();
    setScreen(next);
    if (next === 'journey') setRide((n) => n + 1);
  }, []);
  const goHome = useCallback(() => go('home'), [go]);
  const pick = useCallback(() => go('episodes'), [go]);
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
              <Home train={train} stars={progress.stars.length} onPlay={pick} onTrains={() => go('trains')} />
            )}
            {screen === 'trains' && (
              <TrainSelection selected={train.id} speed={progress.speed} onSelect={progress.setTrain} onHome={goHome} onPlay={pick} />
            )}
            {screen === 'episodes' && (
              <Episodes train={train.id} friend={friend} stars={progress.stars} speed={progress.speed} onHome={goHome} onPick={(id) => { setEpisode(id); go(id && journey.routes[id].double ? 'pair' : 'journey'); }} />
            )}
            {screen === 'pair' && (
              <PairSelection train={train.id} friend={friend} speed={progress.speed} onPair={progress.setPair} onBack={pick} onPlay={play} />
            )}
            {screen === 'journey' && (
              <Journey
                train={train.id}
                friend={friend}
                episode={episode}
                speed={progress.speed}
                mic={progress.mic}
                starred={progress.stars.length > 0}
                onSpeed={progress.setSpeed}
                onMic={progress.setMic}
                onHome={goHome}
                onAgain={play}
                onMore={pick}
                onStar={progress.earnStar}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
