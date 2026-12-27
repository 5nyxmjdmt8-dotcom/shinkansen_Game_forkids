import { useCallback, useEffect, useRef, useState } from 'react';
import { useSpeech } from '../hooks/useSpeech';
import { journey, type RouteId, type SentenceId, type Speed, type TrainId } from '../lib/content';
import { speech } from '../lib/speech';
import { voiceAvailable } from '../lib/voice';
import { AudioPlayer } from '../components/AudioPlayer/AudioPlayer';
import { Caption } from '../components/Caption/Caption';
import { Finale } from '../components/Finale/Finale';
import { HomeIcon, MicIcon, PauseIcon, PlayIcon } from '../components/icons';
import { JourneyScene } from '../components/JourneyScene/JourneyScene';

interface Props {
  train: TrainId;
  friend: TrainId;
  episode: RouteId | null;
  speed: Speed;
  mic: boolean;
  starred: boolean;
  onSpeed: (speed: Speed) => void;
  onMic: (on: boolean) => void;
  onHome: () => void;
  onAgain: () => void;
  onMore: () => void;
  onStar: (route: RouteId) => void;
}

export function Journey({ train, friend, episode, speed, mic, starred, onSpeed, onMic, onHome, onAgain, onMore, onStar }: Props) {
  const [paused, setPaused] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [refused, setRefused] = useState(false);
  const now = useSpeech().sentence;
  const lastHeard = useRef<SentenceId | null>(null);
  if (now) lastHeard.current = now;
  const sentence = now ?? lastHeard.current;
  const speedNow = useRef(speed);
  speedNow.current = speed;

  const say = useCallback((ids: SentenceId[]) => {
    if (ids.length) void speech.sayAll(ids, speedNow.current);
    else speech.stop();
  }, []);

  // The listening tools on the pause screen must still be heard, so only the ride's own speech is cut.
  const pause = useCallback(() => {
    speech.stop();
    setPaused(true);
  }, []);
  const resume = () => {
    speech.stop();
    setPaused(false);
  };

  // Switching apps on the iPad pauses the trip instead of letting it run on.
  useEffect(() => {
    const hide = () => document.hidden && pause();
    document.addEventListener('visibilitychange', hide);
    return () => document.removeEventListener('visibilitychange', hide);
  }, [pause]);

  const arrive = useCallback((route: RouteId) => {
    setArrived(true);
    onStar(route);
  }, [onStar]);
  const refuse = useCallback(() => {
    setRefused(true);
    onMic(false);
  }, [onMic]);

  return (
    <main className="journey">
      <JourneyScene
        journey={journey}
        train={train}
        friend={friend}
        episode={episode}
        paused={paused}
        mic={mic}
        starred={starred}
        onSay={say}
        onMicRefused={refuse}
        onArrive={arrive}
      />
      {arrived && <Finale onSay={say} onAgain={onAgain} onMore={onMore} />}
      <button className="round corner-left" onClick={onHome} aria-label="처음으로"><HomeIcon /></button>
      {!arrived && (
        <button className="round corner-right" onClick={paused ? resume : pause} aria-label={paused ? '계속하기' : '잠깐 멈추기'}>
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      )}
      {sentence && !paused && !arrived && <Caption sentence={sentence} speed={speed} />}
      {paused && (
        <div className="pause-cover">
          <button className="play" onClick={resume} aria-label="계속하기"><PlayIcon /></button>
          {voiceAvailable && (
            <button className="mic-switch" role="switch" aria-checked={mic} lang="ko" onClick={() => { setRefused(false); onMic(!mic); }}>
              <MicIcon />
              <span>
                <b>말로도 하기 {mic ? '켜짐' : '꺼짐'}</b>
                <small>{refused ? '마이크를 쓸 수 없어요. 터치로 모두 할 수 있어요.' : '보호자용: 말소리가 브라우저 회사의 음성 인식 서버로 갈 수 있어요.'}</small>
              </span>
            </button>
          )}
        </div>
      )}
      {sentence && paused && <AudioPlayer sentence={sentence} speed={speed} onSpeed={onSpeed} showKorean />}
    </main>
  );
}
