import journeyData from '../data/journey.json';
import pictureData from '../data/pictures.json';
import sentenceData from '../data/sentences.json';
import trainData from '../data/trains.json';

export type SentenceId = keyof typeof sentenceData;
/** Something a quiz can show: a picture, or a letter. */
export type PictureId = keyof typeof pictureData;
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

export type Action = 'go' | 'light' | 'fish' | 'stop' | 'hot' | 'jump' | 'wash' | 'slow' | 'blast' | 'star' | 'eat' | 'pop' | 'blow' | 'connect' | 'find' | 'push'
  | 'dig' | 'dump' | 'doze' | 'lights' | 'fountain' | 'launch' | 'show' | 'quiz';
export type Color = 'red' | 'yellow' | 'blue' | 'green';
export type Animal = 'cow' | 'sheep' | 'pig';
export type Machine = 'excavator' | 'truck' | 'bulldozer';
export type Thing = Animal | Machine;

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
  /** For 'pop' and 'launch': the balloons or fireworks to choose from, and the one to listen for. */
  balloons?: Color[];
  pick?: Color;
  /** For 'find': who is there, and the one to listen for. */
  things?: Thing[];
  find?: Thing;
  /** For 'quiz': what is on show and which of it is right; `taps` is how many have to be found. */
  choices?: PictureId[];
  answers?: PictureId[];
  /** Said on finding one, where `each` would not fit because the order is free. */
  right?: Partial<Record<PictureId, SentenceId>>;
  /** Where the choices are; on the slope behind the rails when left out. In the trees they are hidden. */
  place?: 'trees' | 'row' | 'sky' | 'line';
  /** The right ones have to be found in the order of `answers`. */
  order?: boolean;
  /** The choices are what this is made of, one part each; 'whole' is only there to look at. */
  build?: 'snowman' | 'volcano' | 'rainbow' | 'whole' | 'missing';
  /** A letter to complete with its other form. */
  match?: PictureId;
  /** Doing this earns one of the stars of the ride. */
  mission?: boolean;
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
  /** Where the nose stands across the screen, to show more of what lies ahead. */
  look?: number;
  /** The train tiptoes this far while the gate waits, a part of the way for each touch. */
  tiptoe?: number;
}

/** The routes that part at the fork. */
export type ForkRoute = 'hill' | 'bridge' | 'valley';
export type RouteId = ForkRoute | 'farm' | 'site' | 'seoul' | 'blossom' | 'snowy' | 'undersea' | 'volcano' | 'rainbow' | 'forest';

export interface Route {
  ko: string;
  /** A second train, picked beforehand, couples on behind. */
  double?: boolean;
  /** The letter learned here. It is not tied to the scenery, so it can move to another adventure. */
  letter?: string;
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
export const pictures = pictureData as Record<PictureId, { ko: string; name?: SentenceId }>;
export const journey = journeyData as unknown as Journey;
/** The adventures in the order they are numbered. */
export const EPISODES: RouteId[] = ['bridge', 'hill', 'valley', 'farm', 'site', 'seoul', 'blossom', 'snowy', 'undersea', 'volcano', 'rainbow', 'forest'];
/** An adventure on a line of its own, without the fork, and with a wide view. */
export const ownLine = (id: RouteId | null) => !!id && !['bridge', 'hill', 'valley'].includes(id);
/** How many stars an adventure gives; the first ones have none on the way. */
export const missionsOf = (id: RouteId) => journey.routes[id].beats.filter((b) => b.gate?.mission).length;

/** Trains that really run coupled together. */
const COUPLES: [TrainId, TrainId][] = [['e5', 'e6'], ['e5', 'e8']];
export const reallyCouple = (a: TrainId, b: TrainId) => COUPLES.some((pair) => a !== b && pair.includes(a) && pair.includes(b));
/** The second train until the child picks one: a real partner where there is one. */
export const partnerOf = (id: TrainId): TrainId => (id === 'e5' ? 'e6' : 'e5');

/** Said when a balloon of another colour is touched. */
export const BALLOON_NAMES: Record<Color, SentenceId> = {
  red: 'its_a_red_balloon', yellow: 'its_a_yellow_balloon', blue: 'its_a_blue_balloon', green: 'its_a_green_balloon',
};

/** Said when a firework of another colour is touched. */
export const FIREWORK_NAMES: Record<Color, SentenceId> = {
  red: 'its_a_red_firework', yellow: 'its_a_yellow_firework', blue: 'its_a_blue_firework', green: 'its_a_green_firework',
};

/** Said when something else than the one asked for is touched. */
export const THING_NAMES: Record<Thing, SentenceId> = {
  cow: 'its_a_cow', sheep: 'its_a_sheep', pig: 'its_a_pig',
  excavator: 'its_an_excavator', truck: 'its_a_dump_truck', bulldozer: 'its_a_bulldozer',
};

/** Must match word_key() in tools/generate_audio.py. A letter by itself is called by its name, unlike the word "a". */
export const wordKey = (word: string) =>
  word !== 'I' && /^([A-Z]|[A-Za-z][!?.,])$/.test(word) ? `letter_${word[0].toLowerCase()}` : word.toLowerCase().replace(/[^a-z]/g, '');

export const wordsOf = (id: SentenceId) => sentences[id].text.split(' ');

export const sentenceClip = (id: SentenceId, speed: Speed) => `./audio/en/${speed}/${id}.mp3`;
export const wordClip = (word: string) => `./audio/en/words/${wordKey(word)}.mp3`;
