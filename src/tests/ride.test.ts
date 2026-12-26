import { describe, expect, it } from 'vitest';
import { journeys } from '../lib/content';
import { advanceRide, startRide } from '../lib/ride';
import { createTrack } from '../lib/track';

/** Runs a whole ride with every sentence taking `speechSeconds` to say. */
function simulate(speechSeconds: number, dt = 1 / 60) {
  const journey = journeys[0];
  const state = startRide(journey);
  const spoken: { id: string; x: number; at: number }[] = [];
  let speechLeft = 0;
  let time = 0;
  let overlaps = 0;
  while (!state.arrived && time < 600) {
    const before = state.x;
    const beat = advanceRide(state, journey, dt, speechLeft > 0);
    expect(state.x).toBeGreaterThanOrEqual(before);
    if (beat) {
      if (speechLeft > 0) overlaps++;
      spoken.push({ id: beat.sentence, x: state.x, at: time });
      speechLeft = speechSeconds;
    }
    speechLeft -= dt;
    time += dt;
  }
  return { journey, state, spoken, time, overlaps };
}

describe('ride', () => {
  it.each([0.5, 1.5, 4, 12])('speaks every beat once, in order, on its cue (%ss clips)', (seconds) => {
    const { journey, state, spoken, overlaps } = simulate(seconds);
    expect(state.arrived).toBe(true);
    expect(spoken.map((s) => s.id)).toEqual(journey.beats.map((b) => b.sentence));
    expect(overlaps).toBe(0);
    spoken.forEach((s, i) => expect(s.x - journey.beats[i].cue).toBeLessThan(15));
  });

  it('keeps a comfortable length for a young child', () => {
    const { time } = simulate(1.5);
    expect(time).toBeGreaterThan(35);
    expect(time).toBeLessThan(80);
  });

  it('survives slow frames', () => {
    expect(simulate(1.5, 0.05).state.arrived).toBe(true);
  });

  it('says the climb while climbing and the tunnel lines at the tunnel', () => {
    const journey = journeys[0];
    const track = createTrack(journey.track);
    const cue = (id: string) => journey.beats.find((b) => b.sentence === id)!.cue;
    expect(track.carriage(cue('up_the_hill'), 300).angle).toBeGreaterThan(2);
    expect(track.carriage(cue('down_the_hill'), 300).angle).toBeLessThan(0);
    expect(Math.abs(cue('into_the_tunnel') - journey.tunnel.from)).toBeLessThan(300);
    expect(cue('too_dark')).toBeGreaterThan(journey.tunnel.from);
    expect(cue('too_dark')).toBeLessThan(journey.tunnel.to);
    expect(Math.abs(cue('out_of_the_tunnel') - journey.tunnel.to)).toBeLessThan(300);
  });
});
