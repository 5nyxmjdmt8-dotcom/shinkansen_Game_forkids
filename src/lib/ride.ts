import type { Beat, Journey } from './content';
import { clamp } from './track';

export interface RideState {
  x: number;
  velocity: number;
  /** Index of the beat spoken most recently, -1 before the first. */
  beat: number;
  /** Seconds since the last speech ended. */
  quiet: number;
  arrived: boolean;
}

export const startRide = (journey: Journey): RideState => ({
  x: journey.startX,
  velocity: 0,
  beat: -1,
  quiet: 99,
  arrived: false,
});

/** Breathing room between the end of one sentence and the start of the next. */
const PAUSE_AFTER_SPEECH = 0.7;
const GLIDE = 40;

/**
 * Moves the train forward by dt seconds and returns the beat to speak, if one
 * was reached. Position drives speech, and speech holds position: the train
 * slows inside a scene while its sentence is playing and never reaches the
 * next cue early, so what the child sees always matches what they hear.
 */
export function advanceRide(state: RideState, journey: Journey, dt: number, speaking: boolean): Beat | null {
  const { beats, cruise, endX } = journey;
  state.quiet = speaking ? 0 : state.quiet + dt;
  const busy = state.quiet < PAUSE_AFTER_SPEECH;
  const current = beats[state.beat] as Beat | undefined;
  const next = beats[state.beat + 1] as Beat | undefined;

  let target = cruise;
  if (busy && current) {
    if (current.waitForAudio) target = 0;
    else if (current.holdAt !== undefined && state.x < current.holdAt) {
      target = Math.max(GLIDE, (current.holdAt - state.x) / 1.5);
    } else if (next) target = (next.cue - state.x) / 1.5;
  }
  // Ease into the platform.
  target = clamp(target, 0, Math.min(cruise, Math.max(14, (endX - state.x) * 0.85)));

  state.velocity += (target - state.velocity) * Math.min(1, dt * 1.8);
  let x = state.x + state.velocity * dt;
  if (next && busy) x = Math.min(x, next.cue - 0.01);
  x = Math.min(x, endX);
  if (busy && current?.waitForAudio) x = state.x;
  state.x = x;
  if (x >= endX) state.velocity = 0;

  if (next && !busy && x >= next.cue) {
    state.beat++;
    state.quiet = 0;
    return next;
  }
  if (!next && !busy && x >= endX) state.arrived = true;
  return null;
}
