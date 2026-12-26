import alphabetData from '../data/alphabet.json';
import journeyData from '../data/journeys.json';
import sentenceData from '../data/sentences.json';
import trainData from '../data/trains.json';

export type SentenceId = keyof typeof sentenceData;
export type TrainId = 'e5' | 'e6' | 'n700s';
export type Speed = 'normal' | 'slow';

export interface Sentence {
  text: string;
  ko: string;
}

export interface Train {
  id: TrainId;
  model: string;
  name: string;
  ko: string;
  sentence: SentenceId;
  accent: string;
  accentDark: string;
}

export interface Beat {
  sentence: SentenceId;
  /** Track position of the train's nose at which the sentence is spoken. */
  cue: number;
  /** Stay in this scene (glide slowly up to here) while the child is still listening. */
  holdAt?: number;
  /** How many times the sentence is spoken on its own. */
  times?: number;
  /** Stand still until the sentence has finished. */
  waitForAudio?: boolean;
}

export interface Journey {
  id: string;
  station: string;
  cruise: number;
  startX: number;
  endX: number;
  track: [number, number][];
  tunnel: { from: number; to: number };
  sunRise: { from: number; to: number };
  beats: Beat[];
}

export interface Station {
  letter: string;
  word: string;
  ko: string;
  art: string;
  letterSentence: SentenceId;
  wordSentence: SentenceId;
  sentences: SentenceId[];
  mission: { prompt: SentenceId; counts: SentenceId[] };
}

export const sentences = sentenceData as Record<SentenceId, Sentence>;
export const trains = trainData as Train[];
export const journeys = journeyData as unknown as Journey[];
export const stations = alphabetData as Station[];

/** Must match word_key() in tools/generate_audio.py. */
export const wordKey = (word: string) => word.toLowerCase().replace(/[^a-z]/g, '');

export const wordsOf = (id: SentenceId) => sentences[id].text.split(' ');

export const sentenceClip = (id: SentenceId, speed: Speed) => `./audio/en/${speed}/${id}.mp3`;
export const wordClip = (word: string) => `./audio/en/words/${wordKey(word)}.mp3`;
