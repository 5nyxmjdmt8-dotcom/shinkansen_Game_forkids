import journeyData from '../data/journey.json';
import sentenceData from '../data/sentences.json';
import trainData from '../data/trains.json';

export type SentenceId = keyof typeof sentenceData;
export type TrainId = 'e5' | 'e6' | 'n700s' | 'doctor' | 'e7' | 'e8' | 's500' | 's800'
  | 's0' | 's100' | 's200' | 'e2' | 'e4' | 's700' | 'n700' | 'alfa';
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

export type Action = 'go' | 'light' | 'fish' | 'stop' | 'hot' | 'jump' | 'wash' | 'slow' | 'blast' | 'star' | 'eat' | 'pop' | 'blow';
export type Color = 'red' | 'yellow' | 'blue' | 'green';

/** Something the child does. The train waits for it, and it always ends in success. */
export interface Gate {
  action: Action;
  /** Said again after "Touch here!" when the child needs help. */
  word: SentenceId;
  /** Spoken words that count as doing it, when the microphone is on. */
  heard: string[];
  /** Touches needed; 1 when left out. */
  taps?: number;
  /** Said after each touch. */
  each?: SentenceId[];
  /** Said when it is done. */
  cheer: SentenceId[];
  /** For 'pop': the balloons in the air, and the one to listen for. */
  balloons?: Color[];
  pick?: Color;
}

export interface Beat {
  /** Sentences spoken one after the other. */
  say: SentenceId[];
  /** Track position of the train's nose at which they are spoken; left out, they follow the beat before. */
  cue?: number;
  /** Stay in this scene (glide slowly up to here) while the child is still listening. */
  holdAt?: number;
  gate?: Gate;
  /** How far the train may creep on while the gate waits. */
  creep?: number;
  /** The train tiptoes this far while the gate waits, a part of the way for each touch. */
  tiptoe?: number;
}

export type RouteId = 'hill' | 'bridge' | 'valley';

export interface Route {
  ko: string;
  /** Where the train stops at Rainbow Station. */
  endX: number;
  /** Height of the rails, as [x, height] points. */
  track: [number, number][];
  /** Moves the camera down between the points and the merge, to show what is below the rails. */
  lift?: number;
  /** Stretches the train travels by itself: [from, to, speed]. */
  auto: [number, number, number][];
  beats: Beat[];
}

export interface Journey {
  cruise: number;
  startX: number;
  length: number;
  river: { from: number; to: number };
  opening: Beat[];
  /** The line splits at `at`; at `merge` the two routes are level again and each goes its own way. */
  fork: { at: number; merge: number; ask: SentenceId };
  routes: Record<RouteId, Route>;
}

export const sentences = sentenceData as Record<SentenceId, Sentence>;
export const trains = trainData as Train[];
export const journey = journeyData as unknown as Journey;
/** The adventures in the order they are numbered. */
export const EPISODES: RouteId[] = ['bridge', 'hill', 'valley'];

/** Said when a balloon of another colour is touched. */
export const BALLOON_NAMES: Record<Color, SentenceId> = {
  red: 'its_a_red_balloon', yellow: 'its_a_yellow_balloon', blue: 'its_a_blue_balloon', green: 'its_a_green_balloon',
};

/** Must match word_key() in tools/generate_audio.py. */
export const wordKey = (word: string) => word.toLowerCase().replace(/[^a-z]/g, '');

export const wordsOf = (id: SentenceId) => sentences[id].text.split(' ');

export const sentenceClip = (id: SentenceId, speed: Speed) => `./audio/en/${speed}/${id}.mp3`;
export const wordClip = (word: string) => `./audio/en/words/${wordKey(word)}.mp3`;
