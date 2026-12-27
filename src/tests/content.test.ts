import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BALLOON_NAMES, FIREWORK_NAMES, THING_NAMES, partnerOf, reallyCouple, journey, sentenceClip, sentences, trains, wordClip, wordsOf, type SentenceId } from '../lib/content';
import { PRAISE, WELCOME } from '../lib/praise';

const exists = (url: string) => fs.existsSync(path.resolve('public', url));
const ids = Object.keys(sentences) as SentenceId[];

describe('content', () => {
  it.each(ids)('%s has normal, slow and word clips', (id) => {
    expect(exists(sentenceClip(id, 'normal'))).toBe(true);
    expect(exists(sentenceClip(id, 'slow'))).toBe(true);
    const words = wordsOf(id);
    if (words.length > 1) for (const word of words) expect(exists(wordClip(word)), word).toBe(true);
  });

  it('uses every sentence, and only sentences that exist', () => {
    const beats = [...journey.opening, ...Object.values(journey.routes).flatMap((r) => r.beats)];
    const used = new Set<string>([
      ...trains.map((t) => t.sentence),
      ...beats.flatMap((b) => [...b.say, ...(b.gate ? [b.gate.word, ...(b.gate.each ?? []), ...b.gate.cheer] : [])]),
      journey.fork.ask, 'touch_here', 'where_do_you_want_to_go', ...PRAISE, ...WELCOME, ...Object.values(BALLOON_NAMES), ...Object.values(FIREWORK_NAMES), ...Object.values(THING_NAMES), 'pick_a_friend',
    ]);
    expect([...used].sort()).toEqual([...ids].sort());
  });

  it('always has the balloon or firework it asks for, by name', () => {
    const gates = Object.values(journey.routes).flatMap((r) => r.beats).flatMap((b) => (b.gate?.pick ? [b.gate] : []));
    expect(gates.length).toBeGreaterThan(0);
    for (const { balloons, pick, word } of gates) {
      expect(balloons).toContain(pick);
      expect(new Set(balloons).size).toBe(balloons!.length);
      expect(sentences[word].text).toContain(pick);
    }
    expect(new Set(gates.map((g) => g.action + g.pick)).size).toBe(gates.length);
  });

  it('always has the animal or machine it asks for, by name', () => {
    const gates = Object.values(journey.routes).flatMap((r) => r.beats).flatMap((b) => (b.gate?.action === 'find' ? [b.gate] : []));
    expect(gates).toHaveLength(6);
    for (const { things, find, word } of gates) {
      expect(things).toContain(find);
      expect(new Set(things).size).toBe(things!.length);
      expect(sentences[word].text).toContain(find);
    }
  });

  it('always finds another train to couple on', () => {
    for (const { id } of trains) expect(partnerOf(id)).not.toBe(id);
    expect(reallyCouple('e5', 'e6') && reallyCouple('e8', 'e5')).toBe(true);
    expect(reallyCouple('e6', 'e8') || reallyCouple('e5', 'e5')).toBe(false);
  });

  it('says something for every touch of a gate that needs several', () => {
    for (const { beats } of Object.values(journey.routes)) {
      for (const { gate } of beats) if (gate?.each) expect(gate.each).toHaveLength(gate.taps!);
    }
  });
});
