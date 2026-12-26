import { motion } from 'framer-motion';
import type { Train } from '../lib/content';
import { Fuji, Star, StationCat } from '../components/art';
import { PlayIcon } from '../components/icons';
import { Cloud } from '../components/JourneyScene/scenery';
import { TrainFront, TrainSide } from '../components/Train/Train';

interface Props {
  train: Train;
  stars: number;
  onPlay: () => void;
  onTrains: () => void;
}

export function Home({ train, stars, onPlay, onTrains }: Props) {
  return (
    <main className="home">
      <div className="home-sky" aria-hidden="true">
        <div className="home-cloud one"><Cloud /></div>
        <div className="home-cloud two"><Cloud /></div>
        <Fuji className="home-fuji" />
        <div className="home-field" />
        <div className="home-rail" />
        <motion.div key={train.id} className="home-train" initial={{ x: '-110%' }} animate={{ x: 0 }} transition={{ duration: 1.5, ease: [0.16, 0.8, 0.3, 1] }}>
          <TrainSide train={train.id} />
        </motion.div>
        <StationCat className="home-cat" />
      </div>
      <div className="home-stars" aria-label={`별 ${stars}개`}><Star empty={stars === 0} /><b>{stars}</b></div>
      <h1 className="home-title" lang="en">Shinkansen <span>English Adventure</span></h1>
      <button className="play" onClick={onPlay} aria-label="여행 시작"><PlayIcon /></button>
      <button className="home-pick" onClick={onTrains} aria-label="기차 바꾸기">
        <TrainFront train={train.id} />
        <span><b>{train.model}</b>{train.name}</span>
      </button>
      <a className="home-tracing" href="./tracing.html" lang="ko">글씨 놀이</a>
    </main>
  );
}
