import { useCallback, useEffect, useRef, useState } from 'react';
import type { Beat, Journey as JourneyData, SentenceId, Speed, TrainId } from '../lib/content';
import { speech } from '../lib/speech';
import { AudioPlayer } from '../components/AudioPlayer/AudioPlayer';
import { HomeIcon, PauseIcon, PlayIcon } from '../components/icons';
import { JourneyScene } from '../components/JourneyScene/JourneyScene';

interface Props {
  journey: JourneyData;
  train: TrainId;
  speed: Speed;
  onSpeed: (speed: Speed) => void;
  onHome: () => void;
  onArrive: () => void;
}

export function Journey({ journey, train, speed, onSpeed, onHome, onArrive }: Props) {
  const [sentence, setSentence] = useState<SentenceId | null>(null);
  const [paused, setPaused] = useState(false);
  const speedNow = useRef(speed);
  speedNow.current = speed;

  useEffect(() => {
    speech.setPaused(paused);
    return () => speech.setPaused(false);
  }, [paused]);

  // Switching apps on the iPad pauses the trip instead of letting it run on.
  useEffect(() => {
    const hide = () => document.hidden && setPaused(true);
    document.addEventListener('visibilitychange', hide);
    return () => document.removeEventListener('visibilitychange', hide);
  }, []);

  const speakBeat = useCallback((beat: Beat) => {
    setSentence(beat.sentence);
    void speech.say(beat.sentence, speedNow.current, beat.times);
  }, []);

  return (
    <main className="journey">
      <JourneyScene journey={journey} train={train} paused={paused} onBeat={speakBeat} onArrive={onArrive} />
      <button className="round corner-left" onClick={onHome} aria-label="처음으로"><HomeIcon /></button>
      <button className="round corner-right" onClick={() => setPaused(!paused)} aria-label={paused ? '계속하기' : '잠깐 멈추기'}>
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
      {sentence && !paused && <AudioPlayer sentence={sentence} speed={speed} onSpeed={onSpeed} />}
      {paused && (
        <div className="pause-cover">
          <button className="play" onClick={() => setPaused(false)} aria-label="계속하기"><PlayIcon /></button>
        </div>
      )}
    </main>
  );
}
