import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  journeys, sentenceClip, sentences, stations, trains, wordClip, wordsOf, type SentenceId,
} from '../lib/content';

const exists = (url: string) => fs.existsSync(path.resolve('public', url));
const ids = Object.keys(sentences) as SentenceId[];

describe('content', () => {
  it.each(ids)('%s has normal, slow and word clips', (id) => {
    expect(exists(sentenceClip(id, 'normal'))).toBe(true);
    expect(exists(sentenceClip(id, 'slow'))).toBe(true);
    const words = wordsOf(id);
    if (words.length > 1) for (const word of words) expect(exists(wordClip(word)), word).toBe(true);
  });

  it('only refers to sentences that exist', () => {
    const used = [
      ...trains.map((t) => t.sentence),
      ...journeys.flatMap((j) => j.beats.map((b) => b.sentence)),
      ...stations.flatMap((s) => [
        s.letterSentence, s.wordSentence, ...s.sentences, s.mission.prompt, ...s.mission.counts,
      ]),
    ];
    expect(used.filter((id) => !ids.includes(id))).toEqual([]);
  });

  it('sends every journey to a station that exists', () => {
    for (const j of journeys) expect(stations.some((s) => s.letter === j.station)).toBe(true);
  });
});
