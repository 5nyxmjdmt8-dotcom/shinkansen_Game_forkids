import { type CSSProperties, Fragment, memo, useEffect, useMemo, useRef, useState } from 'react';
import { BALLOON_NAMES, FIREWORK_NAMES, THING_NAMES, type Action, type Color, type ForkRoute, type Gate, type PictureId, type Journey, ownLine, pictures, RouteId, SentenceId, type Thing, TrainId } from '../../lib/content';
import { act, advanceRide, atFork, choose, openGate, routeTrack, startRide } from '../../lib/ride';
import { sfx } from '../../lib/sfx';
import { speech } from '../../lib/speech';
import { clamp, ramp, type Track } from '../../lib/track';
import { listenFor } from '../../lib/voice';
import { ActionButton } from '../ActionButton/ActionButton';
import { Fuji, Star } from '../art';
import { CAR_HEIGHT, CAR_LENGTH, TrainCar, type CarKind } from '../Train/Train';
import {
  ANIMAL_SPOTS, Balloon, BALLOON_SPOTS, Boulder, CANDY, CANYON, COOKIE, CROSSING, DINO, ElephantFamily, EpisodeBehind, EpisodeFront, Fish, FISH, FLIGHT, ICE, Lifter, MACHINE_SPOTS, MUD, BUILD_AT, MATCH_BOARD, POND, QUIZ_SPOTS, ROCK, SEA, SNOW, SpaceSky, STARS, THINGS, TUNNEL, Whale,
} from './episodes';
import { BlossomCover, Petals } from './blossom';
import { Bird } from './friends';
import { Bulldozer, DumpTruck, Excavator } from './machines';
import { MatchBoard, Picture } from './pictures';
import { City, createSeoul, Firework, FIREWORK_COLORS, HanRiver, HORIZON, Launcher, NightSky, Show } from './seoul';
import { Flurry, Snowman } from './snowy';
import { FourRainbow, type Band } from './rainbow';
import { Volcano } from './volcano';

const BANDS: Band[] = ['red', 'yellow', 'green', 'blue'];
import { createSite, WORKERS } from './site';
import { BridgeRoute, Cloud, Foreground, Hand, HillRoute, Hills, Lineside, RouteArt, ValleyRoute } from './scenery';

const CARS: CarKind[] = ['lead', 'middle', 'tail'];
/** Coupled trains are two cars each, so that both can be seen. */
const SHORT: CarKind[] = ['lead', 'tail'];
const COUPLING = 8;
/** The scene is laid out in these units and scaled to the screen. */
const VIEW_HEIGHT = 800;
const MIN_VIEW_WIDTH = 900;
/** On a line of its own the picture steps back this far. */
const WIDE = { height: 1200, width: 1500 };
const RAIL_Y = 540;
const DARK_SIZE = 4400;
/** Where the train's nose sits across the screen: further back at a fork, to show both routes. */
const TRAIN_AT = 0.52;
const TRAIN_AT_FORK = 0.36;
const TRAIN_AT_WIDE = 0.84;
/** At the station the picture moves on a little, to show who is waiting there. */
const TRAIN_AT_PARTY = 0.72;
/** Where the friend comes into sight, and the gap it leaves until the child connects the trains. */
const FRIEND = { from: 2350, to: 3250, far: 2300, gap: 170 };
const THING_SOUND: Record<Thing, () => void> = { cow: sfx.moo, sheep: sfx.baa, pig: sfx.oink, excavator: sfx.honk, truck: sfx.honk, bulldozer: sfx.honk };
/** Where the fireworks of one question wait on the river. */
const LAUNCH_SPOTS = [-860, -460, -60];
/** The machine that does each job, and the job it can be touched for. */
const JOBS = [
  { thing: 'excavator', action: 'dig', art: <Excavator working /> },
  { thing: 'truck', action: 'dump', art: <DumpTruck working /> },
  { thing: 'bulldozer', action: 'doze', art: <div className="driving"><Bulldozer /></div> },
] as const;
/** How far past the points the route buttons stand. */
const SIGN_AHEAD = 450;
/** After letting go, the train keeps rolling for a moment. */
const ROLL_SECONDS = 1.3;
const ROLL_SPEED = 170;
/** A drag this long at a fork picks a route; upwards, it jumps. */
const CHOOSING_DRAG = 70;
/** The picture moves up this much at the fork, so the valley is not hidden by the caption. */
const FORK_LIFT = 150;
const HINT_AFTER = 1.6;
/** A child who does nothing gets help twice, then the story goes on by itself. */
const HELP_AFTER = 5;
const HELPS = 2;
const SELF_DRIVE = 260;
/** Gates that also work by holding: seconds until done. */
const HOLDING: Partial<Record<Action, number>> = { wash: 2.4, slow: 5 };

interface Props {
  journey: Journey;
  train: TrainId;
  /** The train that couples on, in an adventure for two. */
  friend: TrainId;
  /** The adventure picked beforehand; without one the child chooses at the fork. */
  episode: RouteId | null;
  paused: boolean;
  mic: boolean;
  /** Wears the golden star of an earlier adventure. */
  starred: boolean;
  onSay: (ids: SentenceId[]) => void;
  onMicRefused: () => void;
  onArrive: (route: RouteId) => void;
}

interface Finger {
  id: number;
  x: number;
  y: number;
  /** Where the current gesture started; reset on arriving at a fork so a held finger does not choose. */
  startX: number;
  startY: number;
  onTrain: boolean;
  moved: boolean;
  /** Already down when the gate opened, so it is still pulling, not answering the gate. */
  stale?: boolean;
}

/** The scenery never changes during a ride, apart from the adventure being laid out at the fork. */
const World = memo(function World({ journey, tracks, route }: { journey: Journey; tracks: Record<RouteId, Track>; route: RouteId | null }) {
  const own = ownLine(route);
  return (
    <>
      {route === 'seoul' && <div className="depth" style={{ zIndex: 0 }}><HanRiver length={journey.length} /></div>}
      <div className="depth" style={{ zIndex: 1 }}><Lineside /></div>
      <div className="depth" style={{ zIndex: 2 }}>
        {!own && <HillRoute journey={journey} hill={tracks.hill} />}
        {route && <EpisodeBehind route={route} journey={journey} track={tracks[route]} />}
      </div>
      <div className="depth" style={{ zIndex: 5 }}>
        {!own && <><BridgeRoute journey={journey} /><ValleyRoute journey={journey} valley={tracks.valley} /></>}
      </div>
      <div className="depth" style={{ zIndex: 7 }}>
        <Foreground />
        {route && <EpisodeFront route={route} track={tracks[route]} />}
      </div>
    </>
  );
});

const Mud = ({ width }: { width: number }) => (
  <svg className="car-part" data-mud viewBox={`0 0 ${width} 150`} width={width} height="150" aria-hidden="true">
    {Array.from({ length: Math.floor(width / 62) }, (_, i) => (
      <path
        key={i}
        transform={`translate(${14 + i * 60} ${46 + ((i * 37) % 48)}) scale(${0.8 + ((i * 3) % 5) / 7})`}
        d="M0 14C-4 -8 18 -18 30 -4C48 -12 58 10 44 20C46 36 24 40 18 28C8 34 0 26 0 14Z"
        fill={i % 2 ? '#6f4524' : '#8a5a33'}
      />
    ))}
  </svg>
);

/** A hungry face for Candy Land. */
const Face = () => (
  <div className="face" data-layer="face">
    <svg viewBox="0 0 170 130" aria-hidden="true">
      <circle cx="34" cy="22" r="20" fill="#fff" stroke="#26303a" strokeWidth="4" /><circle cx="78" cy="28" r="20" fill="#fff" stroke="#26303a" strokeWidth="4" />
      <circle cx="41" cy="24" r="9" fill="#26303a" /><circle cx="85" cy="30" r="9" fill="#26303a" />
      <g data-layer="jaw" style={{ transformOrigin: '110px 72px' }}>
        <path d="M58 72C80 66 136 70 168 88C160 122 74 132 58 72Z" fill="#8c1f35" stroke="#26303a" strokeWidth="4" strokeLinejoin="round" />
        <path d="M84 108C98 96 126 98 138 110C122 120 100 120 84 108Z" fill="#f58a9b" />
        <path d="M66 72L76 86L88 71L100 87L112 73L124 90L136 77L146 92L156 83" fill="#fff" />
      </g>
    </svg>
  </div>
);

const Rocket = () => (
  <div className="rocket" data-rocket>
    <svg viewBox="0 0 330 80" aria-hidden="true">
      <g data-flame>
        <path className="flame" d="M70 18C30 14 0 30 -70 40C0 50 30 66 70 62Z" fill="#ff8a1f" />
        <path className="flame" d="M70 28C46 26 20 34 -16 40C20 46 46 54 70 52Z" fill="#fff0a0" />
      </g>
      <path d="M70 16L56 8V72L70 64Z" fill="#5e6b76" />
      <path d="M70 14H250C290 16 318 30 328 40C318 50 290 64 250 66H70Z" fill="#fff" stroke="#c3ccd6" strokeWidth="3" />
      <path d="M250 14C290 16 318 30 328 40C318 50 290 64 250 66Z" fill="#e23b4e" />
      <path d="M70 14H120L84 -8H62ZM70 66H120L84 88H62ZM150 14H172V66H150Z" fill="#e23b4e" />
    </svg>
  </div>
);

const Wing = () => (
  <svg className="wing" viewBox="0 0 220 130" aria-hidden="true">
    <path d="M196 24C140 -4 50 10 6 66C36 60 50 64 58 74C78 66 96 70 104 84C126 74 146 80 152 96C176 92 200 74 210 52Z" fill="#fff" stroke="#8fb4d6" strokeWidth="6" strokeLinejoin="round" />
    <path d="M58 72C90 48 130 38 170 42M104 82C126 62 150 56 184 56" fill="none" stroke="#bcd6ea" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/**
 * The moving picture. The child pulls the train along with a finger, picks a
 * route at the fork and does one thing in every section. A frame loop moves the
 * layers directly, which keeps it smooth on an iPad; React only handles the few
 * things that come and go.
 */
export const JourneyScene = memo(function JourneyScene({ journey, train, friend, episode, paused, mic, starred, ...events }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const live = useRef({ paused, ...events });
  live.current = { paused, ...events };
  const controls = useRef<{ take: (route: RouteId) => void; touch: (whole?: boolean) => void; miss: (name: SentenceId) => void; answer: (choice: number) => void }>(null);

  const [forked, setForked] = useState(false);
  const [route, setRoute] = useState<RouteId | null>(episode);
  const [gate, setGate] = useState<Gate | null>(null);
  const [opening, setOpening] = useState(true);
  const [urgent, setUrgent] = useState(false);
  const [caught, setCaught] = useState<number[]>([]);

  const [popped, setPopped] = useState<Color[]>([]);
  const [found, setFound] = useState<Gate[]>([]);
  /** Right choices already found, by quiz. */
  const [answered, setAnswered] = useState<{ question: Gate; choice: number }[]>([]);
  const own = ownLine(episode);
  const double = !!episode && !!journey.routes[episode].double;
  const kinds = double ? SHORT : CARS;

  const balloons = useMemo(() => journey.routes.valley.beats.flatMap(({ cue = 0, gate: question }) =>
    (question?.balloons ?? []).map((color, i) => ({ question: question!, color, x: cue + BALLOON_SPOTS[i].x, y: BALLOON_SPOTS[i].y }))), [journey]);
  /** Animals and machines to choose from. Questions asked at one place share theirs. */
  const things = useMemo(() => {
    const all: { questions: Gate[]; thing: Thing; x: number; y: number }[] = [];
    let here: typeof all = [];
    for (const { cue, gate: question } of own ? journey.routes[episode!].beats : []) {
      if (cue !== undefined) here = [];
      if (!question?.things) continue;
      if (here.length) here.forEach((t) => t.questions.push(question));
      else {
        here = question.things.map((thing, i) => {
          const spot = (THINGS[thing].machine ? MACHINE_SPOTS : ANIMAL_SPOTS)[i];
          return { questions: [question], thing, x: cue! + spot.x, y: spot.y };
        });
        all.push(...here);
      }
    }
    return all;
  }, [journey, episode, own]);
  const launchers = useMemo(() => journey.routes.seoul.beats.flatMap(({ cue = 0, gate: question }) =>
    (question?.balloons ?? []).map((color, i) => ({ question: question!, color, x: cue + LAUNCH_SPOTS[i] }))), [journey]);
  const quizzes = useMemo(() => (route ? journey.routes[route].beats : []).reduce<{ questions: Gate[]; cue: number }[]>((all, { cue, gate: question }) => {
    // A question without a place of its own is asked about the choices of the one before.
    if (question?.choices && cue === undefined) all[all.length - 1].questions.push(question);
    else if (question?.choices) all.push({ questions: [question], cue: cue! });
    return all;
  }, []), [journey, route]);
  const missions = useMemo(() => (route ? journey.routes[route].beats : []).flatMap(({ gate: question }) => (question?.mission ? [question] : [])), [journey, route]);
  const [earned, setEarned] = useState(0);
  const tracks = useMemo(() => Object.fromEntries((Object.keys(journey.routes) as RouteId[]).map((id) => [id, routeTrack(journey, id)])) as Record<RouteId, Track>, [journey]);

  useEffect(() => {
    const stage = root.current!;
    const layer = (name: string) => stage.querySelector<HTMLElement>(`[data-layer="${name}"]`)!;
    const [view, world, hills, fuji, clouds, dark, beam, cars, hand, snow, whale, elephants, heat, scope, space, stars, face, jaw] =
      ['view', 'world', 'hills', 'fuji', 'clouds', 'dark', 'beam', 'train', 'hand', 'snow', 'whale', 'elephants', 'heat', 'scope', 'space', 'stars', 'face', 'jaw'].map(layer);
    const carriages = [...stage.querySelectorAll<HTMLElement>('[data-car]')];
    const friends = [...stage.querySelectorAll<HTMLElement>('[data-friend]')];
    const rock = stage.querySelector<HTMLElement>('.boulder');
    const site = episode === 'site' ? createSite(stage) : null;
    const seoul = episode === 'seoul' ? createSeoul(stage) : null;
    const city = stage.querySelector<HTMLElement>('[data-layer="city"]');
    const petals = stage.querySelector<HTMLElement>('[data-layer="petals"]');
    const heart = stage.querySelector<HTMLElement>('.together');
    const muds = [...stage.querySelectorAll<SVGElement>('[data-mud]')];
    const wings = [...stage.querySelectorAll<HTMLElement>('.wing')];
    const rockets = [...stage.querySelectorAll<HTMLElement>('[data-rocket]')];
    const lifters = [...stage.querySelectorAll<HTMLElement>('.lifter')];
    const flames = [...stage.querySelectorAll<SVGElement>('[data-flame]')];
    const marker = stage.querySelector<HTMLElement>('[data-marker]')!;
    let items: { el: HTMLElement | SVGElement; x0: number; x1: number; shown: boolean }[] = [];
    let parts: Partial<Record<'cut' | 'residents' | 'ice' | 'falls' | 'asleep' | 'awake', HTMLElement>> = {};
    let cracks: SVGElement[] = [];
    let shards: SVGElement[] = [];
    let bites: SVGElement[] = [];
    let crumbs: HTMLElement[] = [];
    /** Finds the scenery again after React has added the chosen adventure. */
    const collect = () => {
      items = [...stage.querySelectorAll<HTMLElement | SVGElement>('[data-x0]')].map((el) => ({
        el, x0: Number(el.dataset.x0), x1: Number(el.dataset.x1), shown: el.style.display !== 'none',
      }));
      parts = { cut: layer('cut'), residents: layer('residents'), ice: layer('ice'), falls: layer('falls'), asleep: layer('asleep'), awake: layer('awake') };
      cracks = [...stage.querySelectorAll<SVGElement>('[data-crack]')];
      bites = [...stage.querySelectorAll<SVGElement>('[data-bite]')];
      crumbs = [...stage.querySelectorAll<HTMLElement>('[data-crumb]')];
      shards = [...stage.querySelectorAll<SVGElement>('[data-shard]')];
    };
    collect();
    const scenery = new MutationObserver(collect);
    scenery.observe(world, { childList: true, subtree: true });

    let scale = 1;
    let viewWidth = 1200;
    let viewHeight = VIEW_HEIGHT;
    let bounds = stage.getBoundingClientRect();
    /** 0 for one train, 1 for the wider picture with two. */
    let wide = 0;
    const resize = () => {
      bounds = stage.getBoundingClientRect();
      const near = Math.max(VIEW_HEIGHT / bounds.height, MIN_VIEW_WIDTH / bounds.width);
      const far = Math.max(WIDE.height / bounds.height, WIDE.width / bounds.width);
      scale = 1 / (near + (far - near) * wide);
      viewWidth = bounds.width / scale;
      viewHeight = bounds.height / scale;
      view.style.width = `${viewWidth}px`;
      view.style.height = `${viewHeight}px`;
      view.style.transform = `scale(${scale})`;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();

    const ride = startRide(journey);
    if (episode) {
      choose(ride, journey, episode);
      cars.style.zIndex = episode === 'hill' ? '3' : '6';
    }
    let finger: Finger | null = null;
    let roll = 0;
    let idle = 0;
    let helps = 0;
    let selfDrive = false;
    let trainAt = TRAIN_AT;
    let cameraX = 0;
    let cameraY = 0;
    let shake = 0;
    let shownFork = false;
    let shownGate: Gate | undefined;
    let shownUrgent = false;
    let wasFlying = false;
    /** Seconds since the last bite. */
    let bitten = 99;
    /** How full the big balloons are. */
    let air = 0;
    let water = 0;
    const passed = new Set<string>();
    let frame = 0;
    let last = performance.now();
    let arrived = false;

    const railY = () => RAIL_Y + (viewHeight - VIEW_HEIGHT) * 0.62;
    const toWorld = (x: number, y: number) => ({ x: cameraX + x / scale, y: railY() + cameraY - y / scale });
    const once = (name: string, when: boolean, play: () => void) => {
      if (!when || passed.has(name)) return;
      passed.add(name);
      play();
    };

    const take = (id: RouteId) => {
      if (!atFork(ride, journey)) return;
      choose(ride, journey, id);
      cars.style.zIndex = id === 'hill' ? '3' : '6';
      roll = 2.2;
      if (finger) finger.moved = true;
      sfx.points();
      setRoute(id);
      live.current.onSay([]);
    };

    const SOUND: Record<Action, (step: number) => void> = {
      go: () => { sfx.choo(); sfx.whoosh(); },
      light: sfx.light,
      fish: (step) => { sfx.bubbles(); sfx.note(step); },
      stop: () => { sfx.brake(); sfx.elephant(); },
      hot: sfx.sizzle,
      jump: sfx.jump,
      wash: sfx.splash,
      slow: sfx.yawn,
      blast: sfx.blast,
      star: sfx.note,
      eat: sfx.crunch,
      pop: sfx.pop,
      blow: sfx.puff,
      connect: sfx.clunk,
      find: () => sfx.note(3),
      push: sfx.heave,
      dig: sfx.dig,
      dump: sfx.dump,
      doze: sfx.heave,
      lights: sfx.light,
      fountain: sfx.splash,
      launch: sfx.launch,
      show: sfx.show,
      quiz: sfx.note,
    };
    /** Adds to the open gate and tells the child what happened. */
    const progress = (amount: number, right?: SentenceId) => {
      const current = openGate(ride);
      if (!current) return;
      const step = Math.round(ride.progress * (current.taps ?? 1));
      const done = act(ride, amount);
      const said = right ?? current.each?.[step];
      if (!HOLDING[current.action] || done) SOUND[current.action](step);
      if (done) {
        live.current.onSay([...(said ? [said] : []), ...current.cheer]);
        roll = 2.4;
        if (finger) finger.moved = true;
        if (current.action === 'hot') sfx.boom();
        if (current.action === 'hot' || current.action === 'blast') shake = 1;
      } else if (said) live.current.onSay([said]);
      if (done && current.mission) {
        sfx.stamp();
        setEarned((n) => n + 1);
      }
      if (current.action === 'eat') bitten = 0;
      if (current.pick) setPopped((c) => [...c, current.pick!]);
      if (current.find) {
        THING_SOUND[current.find]();
        setFound((c) => [...c, current]);
      }
      if (current.action === 'fish' || current.action === 'star') setCaught((c) => (c.includes(step) ? c : [...c, step]));
    };
    let picked: { question?: Gate; choices: number[] } = { choices: [] };
    const answer = (choice: number) => {
      const current = openGate(ride);
      if (!current?.choices || live.current.paused) return;
      if (picked.question !== current) picked = { question: current, choices: [] };
      if (picked.choices.includes(choice)) return;
      idle = 0;
      picked.choices.push(choice);
      if (current.build === 'volcano') window.setTimeout(() => (current.mission ? sfx.boom() : sfx.puff()), 700);
      setAnswered((c) => [...c, { question: current, choice }]);
      progress(1 / (current.taps ?? 1), current.right?.[current.choices[choice]]);
    };
    const touch = (whole = false) => {
      const current = openGate(ride);
      if (!current || live.current.paused) return;
      idle = 0;
      if (current.choices) {
        // Help, or a spoken answer: find the next right one, or all of them.
        const inTurn = (c: PictureId) => (current.order ? current.answers!.indexOf(c) : 0);
        const left = current.choices.flatMap((c, i) => (current.answers!.includes(c) && !(picked.question === current && picked.choices.includes(i)) ? [i] : [])).sort((a, b) => inTurn(current.choices![a]) - inTurn(current.choices![b]));
        for (const i of left.slice(0, whole ? current.taps ?? 1 : 1)) answer(i);
        return;
      }
      if (current.action === 'slow') sfx.tiptoe();
      progress(whole ? 1 - ride.progress : current.action === 'wash' ? 0.2 : 1 / (current.taps ?? 1));
    };
    /** Something else than the one asked for says its own name; that is never wrong, only something else. */
    const miss = (name: SentenceId) => {
      const current = openGate(ride);
      if (!current || live.current.paused) return;
      idle = 0;
      sfx.boing();
      live.current.onSay([name, current.word]);
    };
    controls.current = { take, touch, miss, answer };

    const down = (event: PointerEvent) => {
      if (finger || live.current.paused) return;
      const target = event.target as Element;
      const holding = HOLDING[openGate(ride)?.action ?? 'go'];
      if (target.closest('button') && !(holding && target.closest('.action'))) return;
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      finger = { id: event.pointerId, x, y, startX: x, startY: y, moved: false, onTrain: !!target.closest('.car') };
      selfDrive = false;
      helps = 0;
      // Capturing from the button would swallow its click, which counts as a touch too.
      if (target.closest('button')) return;
      try {
        stage.setPointerCapture(event.pointerId);
      } catch {
        // The pointer is already gone; pointerup will not come, so forget it.
        finger = null;
      }
    };
    const move = (event: PointerEvent) => {
      if (finger?.id !== event.pointerId) return;
      finger.x = event.clientX - bounds.left;
      finger.y = event.clientY - bounds.top;
      const dx = (finger.x - finger.startX) / scale;
      const rise = (finger.startY - finger.y) / scale;
      const distance = Math.hypot(dx, rise);
      if (distance > 12) finger.moved = true;
      if (distance > CHOOSING_DRAG && atFork(ride, journey) && dx > -30) {
        // Pulling up leads over the hill, along leads to the bridge, down into the valley.
        take(rise > Math.abs(dx) * 0.3 ? 'hill' : rise < -Math.abs(dx) * 0.4 ? 'valley' : 'bridge');
      }
      if (rise > CHOOSING_DRAG && openGate(ride)?.action === 'jump') progress(1);
    };
    const up = (event: PointerEvent) => {
      if (finger?.id !== event.pointerId) return;
      const released = finger;
      finger = null;
      if (event.type === 'pointerup' && !released.moved) {
        const spot = toWorld(released.x, released.y);
        if (released.onTrain && openGate(ride)?.action === 'connect') touch();
        else if (released.onTrain) sfx.horn();
        else if (atFork(ride, journey) && spot.x > ride.x + 60) {
          const low = tracks.valley.heightAt(spot.x) / 2;
          take(spot.y > tracks.hill.heightAt(spot.x) / 2 + 50 ? 'hill' : low < -25 && spot.y < low ? 'valley' : 'bridge');
        }
      }
      if (ride.velocity > 20 || released.moved) roll = Math.max(roll, ROLL_SECONDS);
    };
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);

    const pullSpeed = (dt: number) => {
      roll = Math.max(0, roll - dt);
      const rolling = selfDrive ? SELF_DRIVE : roll > 0 ? ROLL_SPEED : 0;
      if (!finger) return rolling;
      // Either hold a finger ahead of the train, or grab the train and drag it.
      const ahead = toWorld(finger.x, finger.y).x - ride.x;
      const dragged = finger.moved ? ((finger.x - finger.startX) / scale) * 2.5 : 0;
      return Math.max(rolling, clamp(Math.max(ahead, dragged) * 1.8, 0, journey.cruise));
    };

    /** Nothing can be failed: help comes by itself, and in the end so does success. */
    const help = (dt: number, speaking: boolean) => {
      const current = openGate(ride);
      const forking = atFork(ride, journey);
      const resting = !current && !forking && ride.velocity < 15 && !(ride.route && ride.beat === ride.beats.length - 1);
      const holding = finger && !finger.stale && current && HOLDING[current.action];
      const waiting = !speaking && !holding && (current || forking || (resting && !finger));
      idle = waiting ? idle + dt : 0;
      if (idle > (helps < HELPS ? HELP_AFTER : 3)) {
        idle = 0;
        helps++;
        if (current) {
          if (helps > HELPS) touch();
          else live.current.onSay(['touch_here', current.word]);
        } else if (forking) {
          if (helps > HELPS) take('bridge');
          else live.current.onSay(['touch_here', journey.fork.ask]);
        } else {
          selfDrive = true;
          helps = 0;
        }
      }
      stage.dataset.hint = String(resting && !finger && idle > HINT_AFTER);
      const wantUrgent = !!current && helps > 0;
      if (wantUrgent !== shownUrgent) {
        shownUrgent = wantUrgent;
        setUrgent(wantUrgent);
      }
    };

    const draw = (dt: number) => {
      const { x, track, since } = ride;
      const height = track.heightAt(x);
      const hill = ride.route === 'hill';
      const bridge = ride.route === 'bridge';
      const valley = ride.route === 'valley';
      if (own && wide < 1 && since.go !== undefined) {
        wide = ramp(x, 1400, 2300);
        resize();
      }
      const place = own ? TRAIN_AT + ((x > journey.routes[ride.route!].endX - 700 ? TRAIN_AT_PARTY : (ride.beats[ride.beat]?.look ?? TRAIN_AT_WIDE)) - TRAIN_AT) * wide : atFork(ride, journey) ? TRAIN_AT_FORK : TRAIN_AT;
      trainAt += (place - trainAt) * Math.min(1, dt * 2);
      shake = Math.max(0, shake - dt * 1.4);
      cameraX = x - viewWidth * trainAt + Math.sin(shake * 60) * shake * 14;
      const { at, merge } = journey.fork;
      const lift = ride.route ? (journey.routes[ride.route].lift ?? 0) : 0;
      const lowered = lift * ramp(x, at + 200, at + 700) * (1 - ramp(x, merge - 500, merge));
      const wantY = (height > 0 && !valley ? Math.min(height, 640) * 0.8 + Math.max(0, height - 640) : height) - lowered - (atFork(ride, journey) ? FORK_LIFT : 0);
      cameraY += (wantY - cameraY) * Math.min(1, dt * 4);

      const rail = railY();
      world.style.transform = `translate3d(${-cameraX}px, ${rail + cameraY}px, 0)`;
      hills.style.transform = `translate3d(${-cameraX * 0.3}px, ${rail - 250 + cameraY * 0.45}px, 0)`;
      fuji.style.transform = `translate3d(${viewWidth * 0.5 - cameraX * 0.03}px, ${rail - 380 + cameraY * (cameraY > 0 ? 0.42 : 0.25)}px, 0)`;
      if (city) city.style.transform = `translate3d(${-cameraX * 0.12}px, ${rail - HORIZON + cameraY}px, 0)`;
      site?.(ride, dt);
      seoul?.(ride, dt);
      if (petals) petals.style.opacity = String(ramp(x, 4300, 6000));
      clouds.style.transform = `translate3d(${-cameraX * 0.12}px, ${cameraY * 0.15}px, 0)`;

      // Frozen to the spot in front of the ice, the train shivers.
      const shiver = openGate(ride)?.action === 'hot' ? Math.sin(performance.now() / 22) * 2.2 : 0;
      let front = x;
      if (valley) {
        const full = since.blow !== undefined ? 1 : 0.22 * ramp(x, 10250, 10550) + (openGate(ride)?.action === 'blow' ? 0.78 * ride.progress : 0);
        air += (full * (1 - ramp(x, CANYON.to + 250, CANYON.to + 650)) - air) * Math.min(1, dt * 6);
      }
      kinds.forEach((kind, i) => {
        const size = CAR_LENGTH[kind];
        const pose = track.carriage(front, size);
        carriages[i].style.transform =
          `translate3d(${pose.x - size / 2 + shiver}px, ${-pose.y - CAR_HEIGHT}px, 0) rotate(${-pose.angle}deg)`;
        // Balloons stay upright above a tilted carriage.
        if (lifters[i]) lifters[i].style.transform = `rotate(${pose.angle * 0.8}deg) scale(${air})`;
        front = track.behind(front, size + COUPLING);
      });
      if (double) {
        const joined = ramp(since.connect ?? 0, 0, 0.4);
        front = track.behind(front, (FRIEND.far + (FRIEND.gap - FRIEND.far) * ramp(x, FRIEND.from, FRIEND.to)) * (1 - joined));
        SHORT.forEach((kind, i) => {
          const pose = track.carriage(front, CAR_LENGTH[kind]);
          friends[i].style.transform = `translate3d(${pose.x - CAR_LENGTH[kind] / 2}px, ${-pose.y - CAR_HEIGHT}px, 0) rotate(${-pose.angle}deg)`;
          if (i === 0 && heart) {
            const t = since.connect ?? 0;
            heart.style.transform = `translate3d(${pose.x + 200}px, ${-pose.y - 230 - t * 50}px, 0) scale(${ramp(t, 0.35, 0.8)})`;
            heart.style.opacity = String(1 - ramp(t, 2.4, 3.4));
          }
          front = track.behind(front, CAR_LENGTH[kind] + COUPLING);
        });
        if (rock) {
          // Pushed along by the nose; after the last push it rolls on by itself and hops into the pond.
          const t = since.push ?? 0;
          const free = ramp(t, 0.5, 1.8);
          const rolled = Math.max(ROCK.x, x + ROCK.x - 11700) * (1 - free) + POND.x * free;
          rock.style.transform =
            `translate3d(${rolled - ROCK.radius}px, ${-2 * ROCK.radius - Math.sin(free * Math.PI) * 170 + free * (ROCK.radius - POND.y)}px, 0) scale(${1 - ramp(t, 1.7, 2.1)}) rotate(${((rolled - ROCK.x) / ROCK.radius) * 57.3}deg)`;
          once('plunge', t > 1.65, () => { sfx.splash(); sfx.boom(); });
        }
      }

      // It gets dark inside the mountain, and stays dark until the child turns on the light.
      const lit = ramp(since.light ?? 0, 0, 0.5);
      const inside = bridge ? ramp(x, TUNNEL.from + 100, TUNNEL.from + 600) * (1 - ramp(x, TUNNEL.to - 260, TUNNEL.to + 300)) : 0;
      dark.style.opacity = String(inside * (0.55 + 0.42 * ramp(x, TUNNEL.from + 450, TUNNEL.from + 850) - 0.72 * lit));
      dark.style.transform = `translate3d(${x - 130 - DARK_SIZE / 2}px, ${-height - 80 - DARK_SIZE / 2}px, 0)`;
      const depth = bridge || ride.route === 'undersea' ? ramp(-height, 60, 260) : 0;
      beam.style.opacity = String(Math.max(inside * lit, depth * 0.55));
      scope.style.transform = `scaleY(${depth})`;
      const open = bridge ? ramp(x, TUNNEL.from - 450, TUNNEL.from + 60) * (1 - ramp(x, TUNNEL.to + 250, TUNNEL.to + 800)) : 0;
      if (parts.cut) parts.cut.style.opacity = String(open);
      if (parts.residents) parts.residents.style.opacity = String(open * lit);

      // The whale lifts the train ashore on its back.
      if (bridge) {
        const push = ramp(x, 10350, 10680);
        const leave = ramp(x, 11650, 12150);
        const pose = track.carriage(x, CAR_LENGTH.lead);
        whale.style.opacity = String(push * (1 - leave));
        whale.style.transform =
          `translate3d(${pose.x - 560}px, ${-pose.y - 60 + (1 - push) * 320 + leave * 380}px, 0) rotate(${-pose.angle * 0.8}deg)`;
        // The elephants walk off the rails towards us once the train has stopped.
        const walk = ramp(since.stop ?? 0, 0.8, 5);
        const step = walk > 0 && walk < 1 ? Math.abs(Math.sin((since.stop ?? 0) * 5)) * 9 : 0;
        elephants.style.transform = `translate3d(${CROSSING - 60 - walk * 130}px, ${-250 + walk * 190 - step}px, 0) scale(${0.8 + walk * 0.3})`;
        elephants.style.opacity = String(ramp(x, 11900, 12200));
      }

      if (bridge) {
        bitten += dt;
        const eaten = openGate(ride)?.action === 'eat' ? ride.progress : since.eat === undefined ? 0 : 1;
        bites.forEach((b) => (b.style.opacity = eaten >= Number(b.dataset.bite) ? '1' : '0'));
        crumbs.forEach((c, i) => {
          c.style.opacity = String(1 - ramp(bitten, 0.5, 1));
          c.style.transform = `translate(${eaten * 260 - 60 + bitten * ((i % 7) - 4) * 90}px, ${-bitten * (260 + (i % 5) * 90) + bitten * bitten * 900}px) rotate(${bitten * 400}deg)`;
        });
        face.style.opacity = String(ramp(x, CANDY.from + 500, COOKIE - 200) * (1 - ramp(since.eat ?? 0, 3, 4)));
        // Mouth open in front of the cookie; every bite snaps it shut a few times.
        const chewing = 1 - ramp(bitten, 0.8, 1.2);
        jaw.style.transform = `scaleY(${1 - chewing * (0.5 + 0.45 * Math.sin(bitten * 26))})`;
      }

      const awake = since.slow !== undefined && since.slow > 0.5;
      if (parts.asleep) parts.asleep.style.opacity = awake ? '0' : '1';
      if (parts.awake) parts.awake.style.opacity = awake ? '1' : '0';

      if (hill) {
        const heatNow = openGate(ride)?.action === 'hot' ? ride.progress : since.hot === undefined ? 0 : 1 - ramp(since.hot, 1.2, 2.6);
        heat.style.opacity = String(heatNow);
        const broken = since.hot;
        if (parts.ice) parts.ice.style.opacity = broken === undefined ? '1' : '0';
        cracks.forEach((c) => (c.style.opacity = heatNow >= Number(c.dataset.crack) ? '1' : '0'));
        shards.forEach((s, i) => {
          const t = broken ?? 0;
          s.style.opacity = broken === undefined ? '0' : String(1 - ramp(t, 0.7, 1.7));
          s.style.transform = `translate(${t * (120 + (i % 5) * 110)}px, ${-t * (520 - (i % 4) * 110) + t * t * 620}px) rotate(${t * (i % 2 ? 300 : -240)}deg)`;
        });

        const flying = ramp(since.jump ?? 0, 0, 0.4) * (1 - ramp(x, 10900, 11300));
        wings.forEach((w) => (w.style.transform = `scale(${flying}) rotate(${Math.sin(performance.now() / 130) * 14 * flying}deg)`));

        const dirt = ramp(x, MUD.from + 60, MUD.from + 420);
        const washed = openGate(ride)?.action === 'wash' ? ride.progress : ramp(since.wash ?? -1, -1, 0.3);
        muds.forEach((m) => (m.style.opacity = String(dirt * (1 - (since.wash === undefined && openGate(ride)?.action !== 'wash' ? 0 : washed)))));
        water += ((openGate(ride)?.action === 'wash' && (ride.progress > 0 || (finger && !finger.stale)) ? 1 : since.wash !== undefined && since.wash < 1.2 ? 1 : 0) - water) * Math.min(1, dt * 5);
        if (parts.falls) parts.falls.style.opacity = String(water);
      }
      snow.style.opacity = String(hill ? ramp(x, SNOW.from - 100, SNOW.from + 500) * (1 - 0.7 * ramp(x, 7900, 8500)) * (1 - ramp(x, 9200, 9900)) : 0);

      // On the launch ramp the train turns into a rocket, and the sky into space.
      const up = hill ? ramp(x, FLIGHT.from - 420, FLIGHT.from - 120) * (1 - ramp(x, FLIGHT.to - 100, FLIGHT.to + 400)) : 0;
      const burning = up * ramp(since.blast ?? 0, 0, 0.4) * (1 - 0.45 * ramp(x, 16400, 16900)) * (1 - ramp(x, 20000, 20700));
      rockets.forEach((r) => (r.style.transform = `scaleY(${up})`));
      flames.forEach((f) => (f.style.opacity = String(Math.min(1, burning * 1.6))));
      space.style.opacity = String(hill && x > FLIGHT.from ? ramp(height, 450, 1250) : 0);
      stars.style.transform = `translate3d(${(FLIGHT.from - x) * 0.05}px, 0, 0)`;

      hand.style.transform = `translate3d(${x - 60}px, ${-height - 90}px, 0)`;

      for (const item of items) {
        const shown = item.x1 > cameraX - 200 && item.x0 < cameraX + viewWidth + 200;
        if (shown !== item.shown) {
          item.shown = shown;
          item.el.style.display = shown ? '' : 'none';
        }
      }
      marker.style.left = `${clamp((x - journey.startX) / (journey.routes[ride.route ?? 'bridge'].endX - journey.startX), 0, 1) * 100}%`;

      once('friend', double && x > FRIEND.from + 250, sfx.horn);
      once('boat', !!seoul && x > 8300, sfx.boat);
      once('goat', ride.route === 'farm' && x > 16250, sfx.baa);
      once('points', !!episode && !own && x > journey.fork.at - 200, sfx.points);
      once('sea', bridge && x > SEA.from + 200, sfx.splash);
      once('dive', ride.route === 'undersea' && x > 4750, () => { sfx.splash(); sfx.bubbles(); });
      once('whale', bridge && x > 10420, sfx.whale);
      once('breeze', valley && x > CANYON.from + 150, sfx.whoosh);
      once('bird', valley && x > 12850, () => sfx.note(3));
      once('wind', hill && x > SNOW.from + 150, sfx.wind);
      once('ice', hill && x > ICE.from - 500, sfx.wind);
      const flyingNow = hill && x > 9200 && x < 10500;
      if (wasFlying && !flyingNow) sfx.note(2);
      wasFlying = flyingNow;
    };

    let holdSound = 0;
    let snore = 0;
    const tick = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      if (!live.current.paused) {
        const speaking = speech.getState().sentence !== null;
        const beat = advanceRide(ride, journey, dt, { speed: pullSpeed(dt), speaking });
        if (beat) live.current.onSay(beat.say);

        const current = openGate(ride);
        const holding = current && HOLDING[current.action];
        if (holding && finger && !finger.stale) {
          progress(dt / holding);
          holdSound -= dt;
          if (holdSound <= 0) {
            holdSound = current.action === 'wash' ? 0.4 : 0.8;
            if (current.action === 'wash') sfx.water();
            else sfx.tiptoe();
          }
        }
        snore -= dt;
        if (ride.route === 'bridge' && ride.x > DINO - 700 && ride.since.slow === undefined && snore <= 0) {
          snore = 3.2;
          sfx.snore();
        }

        const forking = atFork(ride, journey);
        if (forking !== shownFork) {
          shownFork = forking;
          helps = 0;
          idle = 0;
          setForked(forking);
          if (forking) {
            live.current.onSay([journey.fork.ask]);
            if (finger) Object.assign(finger, { startX: finger.x, startY: finger.y, moved: true });
          }
        }
        const nowGate = openGate(ride);
        if (nowGate !== shownGate) {
          shownGate = nowGate;
          helps = 0;
          idle = 0;
          setGate(nowGate ?? null);
          setOpening(ride.beat < journey.opening.length);
          if (finger) Object.assign(finger, { startX: finger.x, startY: finger.y, stale: true });
        }
        help(dt, speaking);
        draw(dt);
        if (ride.arrived && !arrived) {
          arrived = true;
          live.current.onArrive(ride.route!);
        }
      } else {
        finger = null;
      }
      if (!arrived) frame = requestAnimationFrame(tick);
    };
    draw(1);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scenery.disconnect();
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [journey, tracks, episode, own, double, kinds]);

  // The microphone only listens while the train waits for a word, and never to the game's own voice.
  useEffect(() => {
    if (!mic || !gate || paused) return;
    let stop = () => {};
    let listening = false;
    const update = () => {
      const quiet = speech.getState().sentence === null;
      if (quiet === listening) return;
      listening = quiet;
      stop();
      stop = quiet ? listenFor(gate.heard, () => controls.current?.touch(true), () => live.current.onMicRefused()) : () => {};
    };
    update();
    const unsubscribe = speech.subscribe(update);
    return () => {
      unsubscribe();
      stop();
    };
  }, [mic, gate, paused]);

  return (
    <div className="scene" ref={root} data-route={episode ?? undefined}>
      <div className="view" data-layer="view">
        <div className="layer" data-layer="fuji"><Fuji className="fuji" /></div>
        <div className="layer" data-layer="clouds">
          {[180, 700, 1150, 1650, 2200, 2750].map((x, i) => (
            <div key={x} className="cloud" style={{ left: x, top: 50 + ((i * 67) % 130), width: 170 + ((i * 53) % 90) }}><Cloud /></div>
          ))}
        </div>
        <div className="layer" data-layer="hills"><Hills width={journey.length * 0.3 + 2400} tone={episode === 'snowy' || episode === 'volcano' || episode === 'forest' ? episode : undefined} /></div>
        <div className="space" data-layer="space" aria-hidden="true"><SpaceSky /></div>
        {episode === 'seoul' && <><NightSky /><Show /><div className="layer" data-layer="city"><City /></div></>}
        <div className="layer" data-layer="world">
          <World journey={journey} tracks={tracks} route={route} />
          <div className="depth" data-layer="train" style={{ zIndex: 6 }}>
            {double && SHORT.map((kind, i) => (
              <div key={`friend-${kind}`} className="car" data-friend style={{ width: CAR_LENGTH[kind], height: CAR_HEIGHT, zIndex: 0 }}>
                {i === 0 && <i className="coupler" />}
                <TrainCar train={friend} kind={kind} lit />
              </div>
            ))}
            {kinds.map((kind, i) => (
              <div key={kind} className="car" data-car style={{ width: CAR_LENGTH[kind], height: CAR_HEIGHT, zIndex: kinds.length - i }}>
                {double && kind === 'tail' && <i className="coupler back" />}
                {kind === 'lead' && (
                  <svg className="scope" data-layer="scope" viewBox="0 0 90 90" aria-hidden="true">
                    <path d="M30 90V34C30 16 42 12 72 12V38H54V90Z" fill="#ffc933" /><rect x="66" y="6" width="16" height="38" rx="5" fill="#e79a12" /><rect x="72" y="12" width="8" height="26" rx="3" fill="#bfe6f5" />
                  </svg>
                )}
                <TrainCar train={train} kind={kind} lit />
                <Mud width={CAR_LENGTH[kind] - (kind === 'middle' ? 0 : 40)} />
                {kind !== 'tail' && <><Rocket /><Wing /><div className="lifter"><Lifter colors={kind === 'lead' ? ['#e8434f', '#ffd02e'] : ['#3f8fe0', '#fff']} /></div></>}
                {kind === 'lead' && (
                  <>
                    <div className="heat" data-layer="heat" />
                    <Face />
                    {starred && <div className="nose-star"><Star /></div>}
                    <div className="beam" data-layer="beam" />
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="layer whale" data-layer="whale" style={{ display: route === 'bridge' ? undefined : 'none' }}><Whale /></div>
          <div className="layer elephants" data-layer="elephants" style={{ display: route === 'bridge' ? undefined : 'none' }}><ElephantFamily /></div>
          {route === 'valley' && (
            <>
              <div className="layer" data-x0="12500" data-x1="13900"><div className="flock"><Bird /></div><div className="flock second"><Bird color="#5aa9ee" wing="#3b82c9" /></div></div>
              {balloons.map((b) => (
                <button
                  key={`${b.x}`}
                  className="balloon"
                  data-ready={(gate === b.question && urgent && b.color === b.question.pick) || undefined}
                  data-popped={(b.color === b.question.pick && popped.includes(b.color)) || undefined}
                  data-free={(b.color !== b.question.pick && popped.includes(b.question.pick!)) || undefined}
                  style={{ left: b.x, top: -b.y, animationDelay: `${(b.x % 7) * -0.3}s` }}
                  onClick={(event) => {
                    if (gate !== b.question) return;
                    if (b.color === b.question.pick) return controls.current?.touch();
                    event.currentTarget.animate([{ rotate: '0deg' }, { rotate: '-14deg' }, { rotate: '12deg' }, { rotate: '-7deg' }, { rotate: '0deg' }], 600);
                    controls.current?.miss(BALLOON_NAMES[b.color]);
                  }}
                  aria-label={{ red: '빨간 풍선', yellow: '노란 풍선', blue: '파란 풍선', green: '초록 풍선' }[b.color]}
                >
                  <Balloon color={b.color} />
                </button>
              ))}
            </>
          )}
          {own && (
            <>
              {route === 'farm' && <div className="layer boulder" style={{ width: ROCK.radius * 2 }}><Boulder /></div>}
              {double && <div className="layer together"><svg viewBox="0 0 100 90" aria-hidden="true"><path d="M50 86C10 58 4 40 6 26C10 4 40 2 50 24C60 2 90 4 94 26C96 40 90 58 50 86Z" fill="#ff5d7a" stroke="#fff" strokeWidth="6" /></svg></div>}
              {things.map(({ questions, thing, x, y }) => {
                const asked = !!gate && questions.includes(gate);
                return (
                  <button
                    key={x}
                    className="animal"
                    data-animal={thing}
                    data-machine={THINGS[thing].machine}
                    data-ready={(asked && urgent && thing === gate.find) || undefined}
                    data-found={questions.some((q) => q.find === thing && found.includes(q)) || undefined}
                    style={{ left: x, top: -y }}
                    onClick={(event) => {
                      if (!asked) return;
                      if (thing === gate.find) return controls.current?.touch();
                      event.currentTarget.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], 600);
                      controls.current?.miss(THING_NAMES[thing]);
                    }}
                    aria-label={THINGS[thing].ko}
                  >
                    {THINGS[thing].art}
                  </button>
                );
              })}
              {route === 'site' && JOBS.map(({ thing, action, art }) => (
                <button
                  key={thing}
                  className="worker"
                  data-worker={thing}
                  data-on={found.some((q) => q.find === thing) || undefined}
                  data-gone={(thing === 'truck' && found.some((q) => q.find === 'bulldozer')) || undefined}
                  style={{ left: WORKERS[thing].x, top: -WORKERS[thing].y, width: WORKERS[thing].width }}
                  onClick={() => gate?.action === action && controls.current?.touch()}
                  aria-label={THINGS[thing].ko}
                >
                  {art}
                </button>
              ))}
              {route === 'seoul' && launchers.map(({ question, color, x }) => (
                <button
                  key={x}
                  className="launcher"
                  data-color={color}
                  data-ready={(gate === question && urgent && color === question.pick) || undefined}
                  data-spent={(color !== question.pick && popped.includes(question.pick!)) || undefined}
                  data-fired={(color === question.pick && popped.includes(color)) || undefined}
                  style={{ left: x, top: -176 }}
                  onClick={(event) => {
                    if (gate !== question) return;
                    if (color === question.pick) return controls.current?.touch();
                    event.currentTarget.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], 600);
                    controls.current?.miss(FIREWORK_NAMES[color]);
                  }}
                  aria-label={{ red: '빨간 불꽃', yellow: '노란 불꽃', blue: '파란 불꽃', green: '초록 불꽃' }[color]}
                >
                  <Launcher color={color} />
                  <i className="bloom"><Firework color={FIREWORK_COLORS[color]} /></i>
                </button>
              ))}
            </>
          )}
          {quizzes.map(({ questions, cue }) => {
            const done = (q: Gate) => answered.filter((a) => a.question === q).length >= (q.taps ?? 1);
            const question = questions.find((q) => !done(q)) ?? questions[questions.length - 1];
            const base = route ? tracks[route].heightAt(cue) : 0;
            const { choices, answers, match, place, build, taps = 1 } = question;
            const got = answered.filter((a) => questions.includes(a.question)).map((a) => a.choice);
            const over = questions.every(done);
            const wanted = question.order ? answers!.filter((c) => !got.includes(choices!.indexOf(c))).slice(0, 1) : answers!;
            const next = choices!.findIndex((c, i) => wanted.includes(c) && !got.includes(i));
            return (
              <Fragment key={cue}>
                {match && <div className="match" style={{ left: cue + MATCH_BOARD.x, top: -base - MATCH_BOARD.y }}><MatchBoard from={match} to={answers![0]} done={over} /></div>}
                {build && <div className="build" data-build={build} data-done={over || undefined} style={{ left: cue + BUILD_AT.x, top: -base - BUILD_AT.y }}>{build === 'volcano' ? <Volcano fed={got.length} /> : build !== 'snowman' ? <FourRainbow painted={BANDS.filter((band, i) => (build === 'rainbow' ? i < got.length : build === 'whole' || over || band !== 'green'))} /> : <Snowman parts={got.length} />}</div>}
                {choices!.map((id, i) => {
                  const spot = QUIZ_SPOTS[place ?? (match ? 'match' : 'slope')][i];
                  const right = wanted.includes(id);
                  const found = got.includes(i);
                  return (
                    <button
                      key={i}
                      className="choice"
                      data-choice={id}
                      data-right={right || undefined}
                      data-place={place ?? (match ? 'match' : 'slope')}
                      data-ready={(gate === question && urgent && i === next) || undefined}
                      data-found={found || undefined}
                      data-used={(found && build !== 'whole' && build) || undefined}
                      data-over={(over && !found && !(right && taps === 1)) || undefined}
                      style={{ left: cue + spot.x, top: -base - spot.y, '--to-build': `${BUILD_AT.x - spot.x}px`, '--lift': `${spot.y - BUILD_AT.y - (build === 'volcano' ? 330 : 230)}px` } as CSSProperties}
                      onClick={(event) => {
                        if (gate !== question || (found && (right || build))) return;
                        if (right) return controls.current?.answer(i);
                        event.currentTarget.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], 600);
                        controls.current?.miss(pictures[id].name!);
                      }}
                      aria-label={pictures[id].ko}
                    >
                      <Picture id={id} />
                      {place === 'trees' && <i className="cover"><BlossomCover /></i>}
                      {question.each && !build && found && <b className="count">{got.indexOf(i) + 1}</b>}
                    </button>
                  );
                })}
              </Fragment>
            );
          })}
          {route !== 'hill' && !own && <div className="fish jumping" style={{ left: 4180, top: 60 }}><Fish /></div>}
          {route === 'bridge' && FISH.map((f, i) => (
            <button
              key={f.x}
              className="fish swimming"
              data-big={f.big || undefined}
              data-caught={caught.includes(i) || undefined}
              data-ready={gate?.action === 'fish' && caught.length === i || undefined}
              style={{ left: f.x, top: -f.y, animationDelay: `${-i * 0.8}s` }}
              onClick={() => controls.current?.touch()}
              aria-label="물고기"
            >
              <Fish color="#4aa3e8" fin="#2b7fc4" />
            </button>
          ))}
          {route === 'hill' && (
            <svg className="prop constellation" data-on={caught.length === STARS.length || undefined} style={{ left: 0, top: 0 }} width="1" height="1" overflow="visible" aria-hidden="true">
              <path d={`M${STARS.map((s) => `${s.x} ${-s.y}`).join('L')}Z`} fill="rgba(255, 242, 122, .18)" stroke="#fff27a" strokeWidth="7" strokeDasharray="4 18" strokeLinecap="round" />
            </svg>
          )}
          {route === 'hill' && STARS.map((s, i) => (
            <button
              key={s.x}
              className="star"
              data-caught={caught.includes(i) || undefined}
              data-ready={gate?.action === 'star' && caught.length === i || undefined}
              style={{ left: s.x, top: -s.y, animationDelay: `${-i * 0.8}s` }}
              onClick={() => controls.current?.touch()}
              aria-label="별"
            >
              <Star />
            </button>
          ))}
          <div className="layer dark" data-layer="dark" style={{ width: DARK_SIZE, height: DARK_SIZE }} />
          {forked && (['hill', 'bridge', 'valley'] as ForkRoute[]).map((id) => (
            <button
              key={id}
              className="route-sign"
              style={{ left: journey.fork.at + SIGN_AHEAD, top: { hill: -230, bridge: -20, valley: 180 }[id] }}
              onClick={() => controls.current?.take(id)}
              aria-label={journey.routes[id].ko}
            >
              <RouteArt route={id} />
            </button>
          ))}
          <div className="hand" data-layer="hand"><Hand /></div>
        </div>
        <div className="snow" data-layer="snow" aria-hidden="true" />
        {episode === 'blossom' && <Petals />}
        {episode === 'snowy' && <Flurry />}
      </div>
      <div className="route" data-layer="route" aria-hidden="true">
        <div className="route-line">
          <span className="route-end"><Star /></span>
          <i data-marker />
        </div>
      </div>
      {missions.length > 0 && <div className="missions" aria-label={`별 ${earned}개`}>{missions.map((_, i) => <i key={i} data-on={i < earned || undefined}><Star /></i>)}</div>}
      {gate && <ActionButton key={`${gate.action}${opening}`} gate={gate} urgent={urgent} corner={opening || gate.action === 'blow'} onAct={() => controls.current?.touch()} />}
    </div>
  );
});
