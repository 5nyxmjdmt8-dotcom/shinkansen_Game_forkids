import type { Action, Beat, Gate, Journey, RouteId } from './content';
import { clamp, createTrack, type Track } from './track';

export interface RideState {
  x: number;
  velocity: number;
  /** Chosen at the fork. */
  route: RouteId | null;
  /** The rails under the train and what will be said, given the route. */
  track: Track;
  beats: Beat[];
  auto: [number, number, number][];
  /** Index of the beat spoken most recently, -1 before the first. */
  beat: number;
  /** How far the child is with the current gate, 0 to 1. */
  progress: number;
  /** Seconds since each action was done. */
  since: Partial<Record<Action, number>>;
  /** Seconds since the last speech ended. */
  quiet: number;
  arrived: boolean;
}

/** What the child does to the train in one frame. */
export interface Pull {
  /** Speed asked for, in track units per second; 0 lets the train stop. */
  speed: number;
  speaking: boolean;
}

/** Breathing room between the end of one sentence and the start of the next. */
const PAUSE_AFTER_SPEECH = 0.4;
const GLIDE = 40;
const CREEP_SPEED = 55;
const TIPTOE_SPEED = 150;
/** The train takes itself in from the last cue, so no child is left short of the platform. */
const HOMEWARD_SPEED = 300;

export const startRide = (journey: Journey): RideState => ({
  x: journey.startX,
  velocity: 0,
  route: null,
  track: createTrack([[0, 0], [journey.length, 0]]),
  beats: journey.opening,
  auto: [],
  beat: -1,
  progress: 0,
  since: {},
  quiet: 99,
  arrived: false,
});

export const routeTrack = (journey: Journey, id: RouteId) =>
  createTrack([[0, 0], ...journey.routes[id].track, [journey.length, 0]]);

export const atFork = (state: RideState, { fork }: Journey) => !state.route && state.x >= fork.at - 60;

/** Takes a route. The rails already travelled and the beats already spoken stay the same. */
export function choose(state: RideState, journey: Journey, id: RouteId) {
  if (state.route) return;
  const route = journey.routes[id];
  state.route = id;
  state.track = routeTrack(journey, id);
  state.beats = [...journey.opening, ...route.beats];
  state.auto = route.auto;
}

/** The gate the train is waiting at, if any. */
export const openGate = (state: RideState): Gate | undefined =>
  state.progress < 1 ? state.beats[state.beat]?.gate : undefined;

/** Adds to the current gate. Returns true when this completes it. */
export function act(state: RideState, amount: number) {
  const gate = openGate(state);
  if (!gate) return false;
  state.progress += amount;
  if (state.progress < 0.999) return false;
  state.progress = 1;
  state.since[gate.action] = 0;
  return true;
}

/**
 * Moves the train forward by dt seconds and returns the beat to speak, if one
 * was reached. The child's pull moves the train, position drives speech, and
 * speech holds position: the train slows inside a scene while its sentences are
 * playing and never reaches the next cue early.
 */
export function advanceRide(state: RideState, journey: Journey, dt: number, pull: Pull): Beat | null {
  const { cruise, fork } = journey;
  const endX = state.route ? journey.routes[state.route].endX : fork.at;
  for (const action of Object.keys(state.since) as Action[]) state.since[action]! += dt;
  state.quiet = pull.speaking ? 0 : state.quiet + dt;
  const busy = state.quiet < PAUSE_AFTER_SPEECH;
  const gate = openGate(state);
  const current = state.beats[state.beat] as Beat | undefined;
  const next = state.beats[state.beat + 1] as Beat | undefined;
  const homeward = !next && state.route !== null;
  const self = state.auto.find(([from, to]) => state.x >= from && state.x < to);

  let stop = endX;
  if (gate) stop = Math.min(stop, current?.cue === undefined ? state.x : current.cue + (current.creep ?? 12) + (current.tiptoe ?? 0) * state.progress);
  // A beat without a cue belongs to the place where the one before it ended.
  if (next && next.cue === undefined) stop = Math.min(stop, state.x);
  if (next?.cue !== undefined && (busy || gate)) stop = Math.min(stop, next.cue - 0.01);

  let target: number;
  if (gate && current?.tiptoe) target = TIPTOE_SPEED;
  else if (gate) target = current?.creep ? CREEP_SPEED : Math.min(pull.speed, cruise);
  else if (self) target = self[2];
  else {
    target = homeward ? HOMEWARD_SPEED : Math.min(pull.speed, cruise);
    if (busy && current?.holdAt !== undefined && state.x < current.holdAt) {
      target = Math.min(target, Math.max(GLIDE, (current.holdAt - state.x) / 1.2));
    }
  }
  if (homeward) target = Math.min(target, Math.max(14, (endX - state.x) * 0.9));
  // Brake for a stop instead of hitting it.
  target = clamp(target, 0, Math.max(12, (stop - state.x) * 2.4));

  const grip = target > state.velocity ? 2.6 : 3;
  state.velocity += (target - state.velocity) * Math.min(1, dt * grip);
  const x = Math.max(state.x, Math.min(stop, state.x + state.velocity * dt));
  if (x === state.x) state.velocity = Math.min(state.velocity, target);
  state.x = x;

  if (next && !busy && !gate && (next.cue === undefined || x >= next.cue)) {
    state.beat++;
    state.progress = 0;
    state.quiet = 0;
    return next;
  }
  if (homeward && !busy && x >= endX - 0.5) state.arrived = true;
  return null;
}
