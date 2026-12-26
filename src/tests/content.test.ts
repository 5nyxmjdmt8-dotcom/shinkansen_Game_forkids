import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import melodies from '../../tools/intonation.json';
import { journey, sentenceClip, sentences, trains, wordClip, wordsOf, type SentenceId } from '../lib/content';
import { PRAISE, WELCOME } from '../lib/praise';

const exists = (url: string) => fs.existsSync(path.resolve('public', url));
const ids = Object.keys(sentences) as SentenceId[];

describe('content', () => {
  it.each(ids)('%s has normal, slow and word clips, and a melody', (id) => {
    expect(exists(sentenceClip(id, 'normal'))).toBe(true);
    expect(exists(sentenceClip(id, 'slow'))).toBe(true);
    const words = wordsOf(id);
    if (words.length > 1) for (const word of words) expect(exists(wordClip(word)), word).toBe(true);
    expect(melodies[id]).toHaveLength(words.length);
  });

  it('uses every sentence, and only sentences that exist', () => {
    const beats = [...journey.opening, ...Object.values(journey.routes).flatMap((r) => r.beats)];
    const used = new Set<string>([
      ...trains.map((t) => t.sentence),
      ...beats.flatMap((b) => [...b.say, ...(b.gate ? [b.gate.word, ...(b.gate.each ?? []), ...b.gate.cheer] : [])]),
      journey.fork.ask, 'touch_here', ...PRAISE, ...WELCOME,
    ]);
    expect([...used].sort()).toEqual([...ids].sort());
  });

  it('says something for every touch of a gate that needs several', () => {
    for (const { beats } of Object.values(journey.routes)) {
      for (const { gate } of beats) if (gate?.each) expect(gate.each).toHaveLength(gate.taps!);
    }
  });
});
