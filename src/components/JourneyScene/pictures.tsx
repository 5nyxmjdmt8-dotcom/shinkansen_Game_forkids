import type { ReactNode } from 'react';
import type { PictureId } from '../../lib/content';
import { StationCat } from '../art';
import { Butterfly, Fox, Frog } from './forest';
import { Egg, Paint } from './rainbow';
import { Bear, Bird, Dino, Duck, Elephant, Fish, Owl, Rabbit, Whale } from './friends';

const Apple = () => (
  <svg viewBox="0 0 150 160" aria-hidden="true">
    <path d="M75 46C74 30 78 18 88 8" fill="none" stroke="#7a4a25" strokeWidth="9" strokeLinecap="round" />
    <path d="M84 30C96 8 122 8 136 18C128 38 104 44 84 30Z" fill="#5cb85f" stroke="#3f9a4d" strokeWidth="3" />
    <path d="M75 46C54 30 10 36 10 86C10 126 40 154 58 154C66 154 70 150 75 150C80 150 84 154 92 154C110 154 140 126 140 86C140 36 96 30 75 46Z" fill="#e8333f" stroke="#b81f2c" strokeWidth="4" />
    <path d="M32 66C24 76 22 90 25 102" fill="none" stroke="#ff9aa0" strokeWidth="9" strokeLinecap="round" />
  </svg>
);

export const Ant = () => (
  <svg viewBox="0 0 250 180" aria-hidden="true">
    <path d="M104 118L88 170H74M124 122V170H112M142 118L160 170H174M60 122L38 168H26" fill="none" stroke="#5b2f22" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="54" cy="98" rx="48" ry="36" fill="#a8482f" stroke="#7c3220" strokeWidth="4" /><path d="M36 68C28 88 28 108 36 128M62 63C56 88 56 110 62 133" fill="none" stroke="#7c3220" strokeWidth="4" opacity=".6" />
    <ellipse cx="124" cy="104" rx="32" ry="25" fill="#b9553a" stroke="#7c3220" strokeWidth="4" />
    <g className="nod">
      <path d="M176 44C172 22 160 12 146 10M204 42C210 22 222 12 236 12" fill="none" stroke="#5b2f22" strokeWidth="6" strokeLinecap="round" /><circle cx="146" cy="10" r="8" fill="#ffc933" /><circle cx="236" cy="12" r="8" fill="#ffc933" />
      <circle cx="190" cy="84" r="46" fill="#c9643f" stroke="#7c3220" strokeWidth="4" />
      <circle cx="176" cy="76" r="13" fill="#fff" /><circle cx="208" cy="76" r="13" fill="#fff" /><circle cx="178" cy="78" r="7" fill="#26303a" /><circle cx="210" cy="78" r="7" fill="#26303a" />
      <path d="M176 102C186 112 200 112 208 102" fill="none" stroke="#5b2f22" strokeWidth="5" strokeLinecap="round" /><circle cx="160" cy="98" r="7" fill="#f08a70" /><circle cx="221" cy="98" r="7" fill="#f08a70" />
    </g>
  </svg>
);

export const Crab = () => (
  <svg viewBox="0 0 260 190" aria-hidden="true">
    <g fill="none" stroke="#c93a34" strokeWidth="12" strokeLinecap="round"><path d="M70 140L36 158L30 180M88 156L62 176L60 186M190 140L224 158L230 180M172 156L198 176L200 186M66 104L34 82M194 104L226 82" /><path d="M106 72V48M154 72V48" strokeWidth="8" /></g>
    <path d="M40 90C10 84 0 52 14 26C22 34 26 42 28 52C34 40 42 30 54 26C68 50 62 80 40 90ZM220 90C250 84 260 52 246 26C238 34 234 42 232 52C226 40 218 30 206 26C192 50 198 80 220 90Z" fill="#ee5048" stroke="#c93a34" strokeWidth="5" strokeLinejoin="round" />
    <path d="M52 116C52 82 90 68 130 68S208 82 208 116C208 150 172 170 130 170S52 150 52 116Z" fill="#ee5048" stroke="#c93a34" strokeWidth="5" />
    <circle cx="106" cy="40" r="17" fill="#fff" stroke="#c93a34" strokeWidth="4" /><circle cx="154" cy="40" r="17" fill="#fff" stroke="#c93a34" strokeWidth="4" /><circle cx="109" cy="42" r="8" fill="#26303a" /><circle cx="151" cy="42" r="8" fill="#26303a" />
    <path d="M108 126C120 140 140 140 152 126" fill="none" stroke="#7c1f1c" strokeWidth="6" strokeLinecap="round" /><circle cx="84" cy="122" r="10" fill="#ff9a8f" /><circle cx="176" cy="122" r="10" fill="#ff9a8f" />
  </svg>
);

export const Dog = () => (
  <svg viewBox="0 0 190 210" aria-hidden="true">
    <g className="waving"><path d="M142 168C172 166 184 140 174 118" fill="none" stroke="#c98a4b" strokeWidth="17" strokeLinecap="round" /></g>
    <path d="M52 124C40 160 40 190 46 204H138C146 188 146 158 134 124Z" fill="#e0a869" /><path d="M72 134C66 160 68 186 74 204H112C118 186 120 160 114 134Z" fill="#fff3e0" />
    <path d="M44 204C40 188 58 182 70 190C76 196 76 206 72 206H46ZM142 204C146 188 128 182 116 190C110 196 110 206 114 206H140Z" fill="#fff3e0" stroke="#c98a4b" strokeWidth="4" />
    <path d="M34 66C34 22 64 10 94 10S154 22 154 66C154 110 128 130 94 130S34 110 34 66Z" fill="#e0a869" />
    <path d="M44 26C16 22 2 56 8 92C12 110 34 108 38 90C42 70 44 50 56 34ZM144 26C172 22 186 56 180 92C176 110 154 108 150 90C146 70 144 50 132 34Z" fill="#a9682f" />
    <path d="M94 62C68 62 58 84 60 100C64 122 80 130 94 130S124 122 128 100C130 84 120 62 94 62Z" fill="#fff3e0" />
    <circle cx="70" cy="62" r="9" fill="#26303a" /><circle cx="118" cy="62" r="9" fill="#26303a" /><circle cx="73" cy="59" r="3" fill="#fff" /><circle cx="121" cy="59" r="3" fill="#fff" />
    <ellipse cx="94" cy="80" rx="13" ry="10" fill="#3a2a22" /><path d="M94 90V98M74 98C80 108 90 108 94 98C98 108 108 108 114 98" fill="none" stroke="#3a2a22" strokeWidth="4" strokeLinecap="round" /><path d="M86 105C86 124 102 124 102 105Z" fill="#f2808a" />
    <path d="M58 132C80 142 108 142 130 132" fill="none" stroke="#e8505b" strokeWidth="11" strokeLinecap="round" /><circle cx="94" cy="148" r="9" fill="#ffd34d" stroke="#e3a912" strokeWidth="3" />
  </svg>
);

const Snowball = () => (
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="82" r="70" fill="#fff" stroke="#9dbbdc" strokeWidth="7" /><path d="M34 104C46 130 78 142 106 132" fill="none" stroke="#cfdff0" strokeWidth="12" strokeLinecap="round" /><circle cx="58" cy="54" r="8" fill="#dbe7f4" /><circle cx="102" cy="76" r="6" fill="#dbe7f4" />
  </svg>
);

const Snowflake = () => (
  <svg viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="94" fill="#3f7fd0" stroke="#fff" strokeWidth="8" />
    <g stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a} 100 100)`} d="M100 100V26M80 38L100 56L120 38M84 66L100 80L116 66" />)}</g>
  </svg>
);

/** A letter on a wooden sign. */
const Letter = ({ letter }: { letter: string }) => (
  <svg viewBox="0 0 220 260" aria-hidden="true">
    <path d="M98 180H122V260H98Z" fill="#9a6b42" />
    <rect x="8" y="8" width="204" height="190" rx="30" fill="#fffdf4" stroke="#c48a56" strokeWidth="14" />
    <text className="letter" x="110" y="158" textAnchor="middle">{letter}</text>
  </svg>
);

const ART: Record<string, ReactNode> = { apple: <Apple />, ant: <Ant />, bear: <Bear />, rabbit: <Rabbit />, bird: <Bird color="#4a90e2" wing="#2f6fbd" />, snowball: <Snowball />, snowflake: <Snowflake />,
  redfish: <Fish color="#e8434f" fin="#b92c38" />, bluefish: <Fish color="#2b55d9" fin="#1c3da8" />, yellowfish: <Fish color="#ffd02e" fin="#e3a912" />, greenfish: <Fish color="#43b457" fin="#2c8a3e" />,
  fish: <Fish />, whale: <Whale />, crab: <Crab />, cat: <StationCat />, dog: <Dog />, dinosaur: <Dino />, duck: <Duck />, elephant: <Elephant />, fox: <Fox />, frog: <Frog />, owl: <Owl />, butterfly: <Butterfly />, egg: <Egg />,
  redpaint: <Paint color="#ef4b52" />, yellowpaint: <Paint color="#ffcf33" />, greenpaint: <Paint color="#4dba5f" />, bluepaint: <Paint color="#3f7fe8" />, pinkpaint: <Paint color="#ff8ac0" />,
};

/** Everything a quiz can ask for; a single character is a letter. */
export const Picture = ({ id }: { id: PictureId }) => (id.length === 1 ? <Letter letter={id} /> : ART[id]);

/** The board for matching two letters: the big one is there, the little one is wanted. */
export const MatchBoard = ({ from, to, done }: { from: PictureId; to: PictureId; done: boolean }) => (
  <svg viewBox="0 0 440 292" aria-hidden="true">
    <path d="M90 200H114V292H90ZM326 200H350V292H326Z" fill="#9a6b42" />
    <rect x="8" y="8" width="424" height="214" rx="36" fill="#fffdf4" stroke="#e58fb4" strokeWidth="14" />
    <text className="letter" x="124" y="172" textAnchor="middle">{from}</text>
    {done ? <text className="letter matched" x="318" y="172" textAnchor="middle">{to}</text> : (
      <rect className="wanted" x="244" y="46" width="148" height="140" rx="24" fill="#ffeef5" stroke="#e58fb4" strokeWidth="8" strokeDasharray="20 16" />
    )}
  </svg>
);
