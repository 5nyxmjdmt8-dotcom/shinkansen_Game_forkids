import { memo, useEffect, useMemo, useRef } from 'react';
import { stations, type Beat, type Journey, type TrainId } from '../../lib/content';
import { advanceRide, startRide } from '../../lib/ride';
import { sfx } from '../../lib/sfx';
import { speech } from '../../lib/speech';
import { clamp, createTrack, ramp } from '../../lib/track';
import { Fuji } from '../art';
import { CAR_HEIGHT, CAR_LENGTH, TrainCar, type CarKind } from '../Train/Train';
import { Cloud, Ground, Hills, SceneryBehind, SceneryFront, Sun } from './scenery';

const CARS: CarKind[] = ['lead', 'middle', 'tail'];
const COUPLING = 8;
/** The scene is laid out in these units and scaled to the screen. */
const VIEW_HEIGHT = 800;
const MIN_VIEW_WIDTH = 900;
const RAIL_Y = 540;
const DARK_SIZE = 4400;

interface Props {
  journey: Journey;
  train: TrainId;
  paused: boolean;
  onBeat: (beat: Beat) => void;
  onArrive: () => void;
}

/**
 * The moving picture. React renders it once; after that a frame loop moves the
 * layers directly, which keeps it smooth on an iPad.
 */
export const JourneyScene = memo(function JourneyScene({ journey, train, paused, onBeat, onArrive }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const live = useRef({ paused, onBeat, onArrive });
  live.current = { paused, onBeat, onArrive };

  const track = useMemo(() => createTrack(journey.track), [journey]);
  const length = journey.track[journey.track.length - 1][0];
  const word = stations.find((s) => s.letter === journey.station)?.word ?? '';

  useEffect(() => {
    const stage = root.current!;
    const layer = (name: string) => stage.querySelector<HTMLElement>(`[data-layer="${name}"]`)!;
    const [view, world, hills, fuji, clouds, sun, dark, beam] =
      ['view', 'world', 'hills', 'fuji', 'clouds', 'sun', 'dark', 'beam'].map(layer);
    const cars = [...stage.querySelectorAll<HTMLElement>('[data-car]')];
    const marker = stage.querySelector<HTMLElement>('[data-marker]')!;
    const items = [...stage.querySelectorAll<HTMLElement | SVGElement>('[data-x0]')].map((el) => ({
      el, x0: Number(el.dataset.x0), x1: Number(el.dataset.x1), shown: true,
    }));

    let viewWidth = 1200;
    let viewHeight = VIEW_HEIGHT;
    const resize = () => {
      const { width, height } = stage.getBoundingClientRect();
      const scale = Math.min(height / VIEW_HEIGHT, width / MIN_VIEW_WIDTH);
      viewWidth = width / scale;
      viewHeight = height / scale;
      view.style.width = `${viewWidth}px`;
      view.style.height = `${viewHeight}px`;
      view.style.transform = `scale(${scale})`;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();

    const ride = startRide(journey);
    let cameraY = 0;
    let frame = 0;
    let last = performance.now();
    let arrived = false;

    const draw = (dt: number) => {
      const { x } = ride;
      const railY = RAIL_Y + (viewHeight - VIEW_HEIGHT) * 0.62;
      const cameraX = x - viewWidth * 0.68;
      const wantY = track.heightAt(x - 200) * 0.8;
      cameraY += (wantY - cameraY) * Math.min(1, dt * 2.5);

      world.style.transform = `translate3d(${-cameraX}px, ${railY + cameraY}px, 0)`;
      hills.style.transform = `translate3d(${-cameraX * 0.3}px, ${railY - 250 + cameraY * 0.45}px, 0)`;
      fuji.style.transform = `translate3d(${viewWidth * 0.5 - cameraX * 0.03}px, ${railY - 380 + cameraY * 0.25}px, 0)`;
      clouds.style.transform = `translate3d(${-cameraX * 0.12}px, ${cameraY * 0.15}px, 0)`;

      const rise = ramp(x, journey.sunRise.from, journey.sunRise.to);
      sun.style.transform = `translate3d(${viewWidth * 0.2}px, ${400 - rise * 340}px, 0)`;
      sun.style.opacity = String(rise);

      let front = x;
      CARS.forEach((kind, i) => {
        const size = CAR_LENGTH[kind];
        const pose = track.carriage(front, size);
        cars[i].style.transform =
          `translate3d(${pose.x - size / 2}px, ${-pose.y - CAR_HEIGHT}px, 0) rotate(${-pose.angle}deg)`;
        front = track.behind(front, size + COUPLING);
      });

      // It gets dark as the train goes in, darkest in the middle, light again on the way out.
      const { from, to } = journey.tunnel;
      const inside = ramp(x, from + 100, from + 900) * (1 - ramp(x, to - 420, to + 260));
      const deep = ramp(x, from + 1500, from + 2100);
      const darkness = inside * (0.62 + 0.38 * deep);
      dark.style.opacity = String(darkness);
      dark.style.transform = `translate3d(${x - 130 - DARK_SIZE / 2}px, ${-track.heightAt(x) - 80 - DARK_SIZE / 2}px, 0)`;
      beam.style.opacity = String(darkness);

      for (const item of items) {
        const shown = item.x1 > cameraX - 200 && item.x0 < cameraX + viewWidth + 200;
        if (shown !== item.shown) {
          item.shown = shown;
          item.el.style.display = shown ? '' : 'none';
        }
      }
      marker.style.left = `${clamp((x - journey.startX) / (journey.endX - journey.startX), 0, 1) * 100}%`;
    };

    const tick = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      if (!live.current.paused) {
        const beat = advanceRide(ride, journey, dt, speech.getState().sentence !== null);
        if (beat) live.current.onBeat(beat);
        draw(dt);
        if (ride.arrived && !arrived) {
          arrived = true;
          live.current.onArrive();
        }
      }
      if (!arrived) frame = requestAnimationFrame(tick);
    };
    draw(1);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [journey, track]);

  const span = journey.endX - journey.startX;
  const mark = (x: number) => `${((x - journey.startX) / span) * 100}%`;

  return (
    <div className="scene" ref={root}>
      <div className="view" data-layer="view">
        <div className="layer" data-layer="fuji"><Fuji className="fuji" /></div>
        <div className="layer" data-layer="clouds">
          {[180, 700, 1150, 1650, 2200, 2750].map((x, i) => (
            <div key={x} className="cloud" style={{ left: x, top: 50 + ((i * 67) % 130), width: 170 + ((i * 53) % 90) }}><Cloud /></div>
          ))}
        </div>
        <div className="layer sun" data-layer="sun"><Sun /></div>
        <div className="layer" data-layer="hills"><Hills width={length * 0.3 + 2400} /></div>
        <div className="layer" data-layer="world">
          <SceneryBehind journey={journey} track={track} word={word} />
          <Ground track={track} length={length} />
          {CARS.map((kind, i) => (
            <div key={kind} className="car" data-car style={{ width: CAR_LENGTH[kind], height: CAR_HEIGHT, zIndex: CARS.length - i }} onPointerDown={sfx.horn}>
              <TrainCar train={train} kind={kind} lit />
              {kind === 'lead' && <div className="beam" data-layer="beam" />}
            </div>
          ))}
          <div className="layer dark" data-layer="dark" style={{ width: DARK_SIZE, height: DARK_SIZE }} />
          <SceneryFront journey={journey} track={track} />
        </div>
      </div>
      <div className="route" aria-hidden="true">
        <div className="route-line">
          <svg style={{ left: mark(3900) }} viewBox="0 0 40 24"><path d="M2 22C12 22 13 4 20 4S28 22 38 22Z" fill="#6fb552" /></svg>
          <svg style={{ left: mark((journey.tunnel.from + journey.tunnel.to) / 2) }} viewBox="0 0 40 24"><path d="M3 22V16A17 14 0 0 1 37 16V22Z" fill="#8e97a1" /><path d="M11 22V17A9 8 0 0 1 29 17V22Z" fill="#39415f" /></svg>
          <span className="route-end">{journey.station}</span>
          <i data-marker />
        </div>
      </div>
    </div>
  );
});
