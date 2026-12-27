import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BALLOON_NAMES, journey, sentenceClip, sentences, trains, wordClip, wordsOf, type SentenceId } from '../lib/content';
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
      journey.fork.ask, 'touch_here', 'where_do_you_want_to_go', ...PRAISE, ...WELCOME, ...Object.values(BALLOON_NAMES),
    ]);
    expect([...used].sort()).toEqual([...ids].sort());
  });

  it('always has the balloon it asks for, by name', () => {
    const gates = Object.values(journey.routes).flatMap((r) => r.beats).flatMap((b) => (b.gate?.action === 'pop' ? [b.gate] : []));
    expect(gates.length).toBeGreaterThan(0);
    for (const { balloons, pick, word } of gates) {
      expect(balloons).toContain(pick);
      expect(new Set(balloons).size).toBe(balloons!.length);
      expect(sentences[word].text).toContain(pick);
    }
    expect(new Set(gates.map((g) => g.pick)).size).toBe(gates.length);
  });

  it('says something for every touch of a gate that needs several', () => {
    for (const { beats } of Object.values(journey.routes)) {
      for (const { gate } of beats) if (gate?.each) expect(gate.each).toHaveLength(gate.taps!);
    }
  });
});
