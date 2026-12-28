import { describe, expect, it } from 'vitest';
import { journey, type Action, type RouteId, type SentenceId } from '../lib/content';
import { act, advanceRide, atFork, choose, openGate, routeTrack, startRide } from '../lib/ride';

const ROUTES: RouteId[] = ['bridge', 'hill', 'valley', 'farm', 'site', 'seoul', 'blossom', 'snowy', 'undersea', 'volcano', 'rainbow', 'forest'];

interface Child {
  /** Seconds each sentence takes. */
  speech?: number;
  dt?: number;
  /** Speed asked for at a given time; the default never lets go. */
  pull?: (time: number) => number;
}

/** Plays a whole ride. The child answers the fork and each touch after one second. */
function play(route: RouteId, { speech = 1.1, dt = 1 / 60, pull = () => 430 }: Child = {}) {
  const state = startRide(journey);
  const spoken: SentenceId[] = [];
  const late: number[] = [];
  const actions: Action[] = [];
  let speechLeft = 0;
  let time = 0;
  let thinking = 0;
  const say = (ids: SentenceId[]) => {
    spoken.push(...ids);
    speechLeft = speech * ids.length;
  };
  while (!state.arrived && time < 900) {
    const before = state.x;
    const beat = advanceRide(state, journey, dt, { speed: pull(time), speaking: speechLeft > 0 });
    expect(state.x).toBeGreaterThanOrEqual(before);
    if (beat) {
      expect(speechLeft).toBeLessThanOrEqual(0);
      if (beat.cue !== undefined) late.push(state.x - beat.cue);
      say(beat.say);
    }
    const gate = openGate(state);
    thinking = (gate || atFork(state, journey)) && speechLeft <= 0 ? thinking + dt : 0;
    if (thinking > 1) {
      thinking = 0;
      if (!gate) choose(state, journey, route);
      else if (act(state, 1 / (gate.taps ?? 1))) {
        actions.push(gate.action);
        say(gate.cheer);
      }
    }
    speechLeft -= dt;
    time += dt;
  }
  return { state, spoken, late, actions, time };
}

describe('ride', () => {
  it.each(ROUTES)('%s: every sentence in order, on its cue', (route) => {
    const beats = [...journey.opening, ...journey.routes[route].beats];
    for (const speech of [0.5, 1.1, 3]) {
      const { state, spoken, late } = play(route, { speech });
      expect(state.arrived).toBe(true);
      expect(spoken).toEqual(beats.flatMap((b) => [...b.say, ...(b.gate?.cheer ?? [])]));
      for (const distance of late) expect(distance).toBeLessThan(25);
    }
  });

  it('gives each route its own story', () => {
    expect(play('bridge').actions).toEqual(['go', 'light', 'fish', 'stop', 'go', 'slow', 'eat']);
    expect(play('hill').actions).toEqual(['go', 'hot', 'jump', 'wash', 'blast', 'star']);
    expect(play('valley').actions).toEqual(['go', 'pop', 'pop', 'pop', 'blow']);
    expect(play('farm').actions).toEqual(['go', 'connect', 'find', 'find', 'find', 'push']);
    expect(play('site').actions).toEqual(['go', 'connect', 'find', 'dig', 'find', 'dump', 'find', 'doze']);
    expect(play('seoul').actions).toEqual(['go', 'connect', 'lights', 'fountain', 'launch', 'launch', 'launch', 'show']);
    expect(play('blossom').actions).toEqual(['go', 'connect', 'quiz', 'quiz', 'quiz', 'quiz']);
    // One train alone from here on: nothing to couple.
    expect(play('forest').actions).toEqual(['go', ...Array(7).fill('quiz')]);
    expect(play('rainbow').actions).toEqual(['go', 'connect', ...Array(7).fill('quiz')]);
    expect(play('volcano').actions).toEqual(['go', 'connect', ...Array(6).fill('quiz')]);
    expect(play('undersea').actions).toEqual(['go', 'connect', ...Array(8).fill('quiz')]);
    expect(play('snowy').actions).toEqual(['go', 'connect', 'quiz', 'quiz', 'quiz', 'quiz', 'quiz']);
  });

  it('says hill sentences only on the hill and bridge sentences only on the bridge', () => {
    expect(play('hill').spoken).toContain('up_the_hill');
    expect(play('hill').spoken).not.toContain('over_the_bridge');
    expect(play('bridge').spoken).toContain('over_the_bridge');
    expect(play('bridge').spoken).not.toContain('up_the_hill');
  });

  it('goes straight to the adventure picked beforehand', () => {
    for (const route of ROUTES) {
      const state = startRide(journey);
      choose(state, journey, route);
      const spoken: SentenceId[] = [];
      for (let i = 0; i < 20000 && !state.arrived; i++) {
        const beat = advanceRide(state, journey, 1 / 60, { speed: 430, speaking: false });
        if (beat) spoken.push(...beat.say);
        if (openGate(state)) act(state, 1);
        expect(atFork(state, journey)).toBe(false);
      }
      expect(state.arrived).toBe(true);
      expect(spoken).toEqual([...journey.opening, ...journey.routes[route].beats].flatMap((b) => b.say));
    }
  });

  it('waits for GO, then for the child to pull', () => {
    const state = startRide(journey);
    const wait = (speed: number) => {
      for (let i = 0; i < 1200; i++) advanceRide(state, journey, 1 / 60, { speed, speaking: false });
    };
    wait(430);
    expect(state.x).toBeLessThan(journey.startX + 20);
    act(state, 1);
    wait(0);
    expect(state.x).toBeLessThan(journey.startX + 20);
    wait(430);
    expect(atFork(state, journey)).toBe(true);
    expect(state.x).toBeLessThanOrEqual(journey.fork.at);
  });

  it('tiptoes past the dinosaur a step at a time', () => {
    const state = startRide(journey);
    choose(state, journey, 'bridge');
    state.beat = state.beats.findIndex((b) => b.gate?.action === 'slow');
    const { cue, tiptoe } = state.beats[state.beat];
    state.x = cue!;
    const wait = () => {
      for (let i = 0; i < 600; i++) advanceRide(state, journey, 1 / 60, { speed: 430, speaking: false });
    };
    wait();
    expect(state.x - cue!).toBeLessThan(20);
    act(state, 1 / 3);
    wait();
    expect(state.x - cue!).toBeGreaterThan(tiptoe! / 3 - 5);
    expect(state.x - cue!).toBeLessThan(tiptoe! / 3 + 20);
  });

  it('never lands or stops in mid-air', () => {
    const state = startRide(journey);
    advanceRide(state, journey, 0.01, { speed: 0, speaking: false });
    act(state, 1);
    choose(state, journey, 'hill');
    state.x = 9122;
    state.beat = state.beats.findIndex((b) => b.gate?.action === 'jump');
    state.progress = 1;
    // The child has let go and speech goes on and on.
    for (let i = 0; i < 1200; i++) advanceRide(state, journey, 1 / 60, { speed: i < 30 ? 430 : 0, speaking: true });
    expect(state.x).toBeGreaterThan(10900);
  });

  it('works for a child who pulls in short bursts, and on slow frames', () => {
    const bursts = (time: number) => (time % 3 < 1 ? 430 : 0);
    for (const route of ROUTES) {
      expect(play(route, { pull: bursts }).state.arrived).toBe(true);
      expect(play(route, { dt: 0.05 }).state.arrived).toBe(true);
    }
  });

  it('takes about two minutes at most', () => {
    for (const route of ROUTES) {
      const { time } = play(route);
      expect(time).toBeGreaterThan(60);
      expect(time).toBeLessThan(140);
    }
  });

  it('matches the scenery', () => {
    const slope = (route: RouteId, id: SentenceId) => {
      const beat = journey.routes[route].beats.find((b) => b.say.includes(id))!;
      return routeTrack(journey, route).carriage(beat.cue! + 60, 150).angle;
    };
    expect(slope('hill', 'up_the_hill')).toBeGreaterThan(5);
    expect(slope('hill', 'down_the_hill')).toBeLessThan(0);
    expect(slope('valley', 'lets_go_down_to_the_valley')).toBeLessThan(-5);
    expect(slope('valley', 'up_up_up')).toBeGreaterThan(5);
    expect(slope('valley', 'lets_go_down')).toBeLessThan(0);
    expect(slope('bridge', 'were_under_the_sea')).toBeLessThan(-5);
    expect(slope('farm', 'lets_climb_the_mountain')).toBeGreaterThan(0);
    expect(slope('farm', 'lets_go_down')).toBeLessThan(0);
  });
});
