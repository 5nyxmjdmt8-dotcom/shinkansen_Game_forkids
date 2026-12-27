import type { ReactNode } from 'react';
import type { Action, Gate } from '../../lib/content';

const ART: Record<Exclude<Action, 'fish' | 'star' | 'pop' | 'find' | 'launch' | 'quiz'>, { ko: string; word: string; art: ReactNode }> = {
  go: {
    ko: '출발', word: 'GO!',
    art: <path d="M24 50H70M50 26L76 50L50 74" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />,
  },
  stop: {
    ko: '멈추기', word: 'STOP',
    art: (
      <path d="M32 52V30C32 22 42 22 42 30V22C42 14 52 14 52 22V24C52 16 62 16 62 24V32C62 25 71 25 71 33V60C71 76 62 86 50 86C38 86 32 78 24 64C19 55 27 50 32 57Z" fill="#fff" />
    ),
  },
  light: {
    ko: '불 켜기', word: 'Light!',
    art: (
      <>
        <path d="M50 8C28 8 17 25 17 42C17 57 31 64 34 77H66C69 64 83 57 83 42C83 25 72 8 50 8Z" fill="#fff6c9" stroke="#8a5a00" strokeWidth="5" />
        <path d="M36 85H64M42 94H58" stroke="#5e6b76" strokeWidth="7" strokeLinecap="round" />
        <path d="M40 46L50 55L60 46M50 55V75" fill="none" stroke="#8a5a00" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  hot: {
    ko: '뜨겁게', word: 'Hot!',
    art: (
      <>
        <path d="M50 6C54 26 82 36 82 64C82 84 68 95 50 95C32 95 18 84 18 64C18 50 28 44 32 30C38 36 41 40 42 46C50 36 52 22 50 6Z" fill="#fff" />
        <path d="M51 40C54 52 69 58 69 72C69 84 60 90 50 90C40 90 32 83 32 73C32 64 39 60 41 53C45 56 47 58 48 62C51 56 52 48 51 40Z" fill="#ffb02e" />
      </>
    ),
  },
  jump: {
    ko: '점프', word: 'Jump!',
    art: <path d="M50 84V22M22 48L50 18L78 48" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />,
  },
  blast: {
    ko: '로켓 발사', word: '3, 2, 1!',
    art: (
      <>
        <path d="M34 60L18 78V90L36 80ZM66 60L82 78V90L64 80Z" fill="#ffd34d" />
        <path d="M50 4C68 18 72 40 68 80H32C28 40 32 18 50 4Z" fill="#fff" />
        <circle cx="50" cy="42" r="10" fill="#8fd0ee" stroke="#33425a" strokeWidth="4" />
        <path d="M40 84C40 92 46 92 50 100C54 92 60 92 60 84Z" fill="#ffb02e" />
      </>
    ),
  },
  eat: {
    ko: '냠냠 먹기', word: 'Eat!',
    art: (
      <>
        <path d="M50 8C56 18 66 20 74 16C76 26 84 32 94 34C98 64 78 94 50 94C24 94 6 74 6 50C6 26 26 8 50 8Z" fill="#e8b36a" stroke="#8a5a2b" strokeWidth="5" />
        <g fill="#6b3f1d"><circle cx="34" cy="36" r="7" /><circle cx="58" cy="44" r="6" /><circle cx="30" cy="64" r="6" /><circle cx="54" cy="72" r="7" /><circle cx="76" cy="58" r="6" /></g>
      </>
    ),
  },
  blow: {
    ko: '풍선 불기', word: 'Blow!',
    art: (
      <>
        <path d="M58 6C78 6 90 20 90 40C90 58 76 70 62 74L58 82H50L48 72C36 66 26 54 26 38C26 20 40 6 58 6Z" fill="#ff5d5d" stroke="#fff" strokeWidth="5" />
        <path d="M44 20C38 26 36 34 38 42" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M6 84H34M2 70H22M14 97H40" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  },
  connect: {
    ko: '연결하기', word: 'Click!',
    art: (
      <>
        <path d="M2 34H30C40 34 44 42 44 50C44 58 40 66 30 66H2ZM98 34H70C60 34 56 42 56 50C56 58 60 66 70 66H98Z" fill="#fff" />
        <path d="M34 50H66" stroke="#ffd34d" strokeWidth="12" strokeLinecap="round" /><path d="M50 26V12M36 28L28 16M64 28L72 16" stroke="#ffd34d" strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  },
  push: {
    ko: '밀기', word: 'Push!',
    art: (
      <>
        <path d="M4 50H46M28 30L48 50L28 70" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M66 24L84 22L98 40L96 64L82 78H66L56 64L54 40Z" fill="#c3ccd6" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
      </>
    ),
  },
  dig: {
    ko: '땅 파기', word: 'Dig!',
    art: <path d="M88 14L58 44L30 40M30 40L24 58M8 56H46C48 76 38 90 26 90C12 88 4 74 8 56ZM58 92C64 74 82 70 96 92Z" fill="#fff" stroke="#fff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fillOpacity=".95" />,
  },
  dump: {
    ko: '돌 쏟기', word: 'Dump!',
    art: (
      <>
        <path d="M30 60L84 14L98 44L44 78Z" fill="#fff" /><path d="M46 82H96" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <g fill="#ffe08a"><circle cx="24" cy="66" r="8" /><circle cx="12" cy="80" r="7" /><circle cx="28" cy="88" r="8" /></g>
      </>
    ),
  },
  doze: {
    ko: '흙 밀기', word: 'Push!',
    art: (
      <>
        <path d="M94 50H56M70 34L54 50L70 66" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /><path d="M34 18C50 36 50 66 32 86H46C62 66 62 36 48 18Z" fill="#fff" />
        <path d="M2 86C4 62 20 58 30 86Z" fill="#ffe08a" />
      </>
    ),
  },
  lights: {
    ko: '불 켜기', word: 'Lights!',
    art: (
      <>
        <path d="M8 94V44H34V94ZM38 94V18H64V94ZM68 94V54H94V94Z" fill="#fff" />
        <path d="M14 52h6v8h-6zM23 52h6v8h-6zM14 68h6v8h-6zM23 68h6v8h-6zM44 28h6v8h-6zM53 28h6v8h-6zM44 44h6v8h-6zM53 44h6v8h-6zM44 60h6v8h-6zM53 60h6v8h-6zM74 62h6v8h-6zM83 62h6v8h-6zM74 78h6v8h-6z" fill="#ffb81f" />
      </>
    ),
  },
  fountain: {
    ko: '분수 켜기', word: 'Water!',
    art: <g fill="none" strokeWidth="8" strokeLinecap="round"><path d="M50 84C50 40 40 16 26 16S8 40 8 64" stroke="#ff8a96" /><path d="M50 84C50 46 44 34 36 34S24 48 24 66" stroke="#ffe08a" /><path d="M50 84C50 46 56 34 64 34S76 48 76 66" stroke="#9df0b4" /><path d="M50 84C50 40 60 16 74 16S92 40 92 64" stroke="#fff" /><path d="M14 90H86" stroke="#fff" /></g>,
  },
  show: {
    ko: '큰 불꽃 쏘기', word: '3, 2, 1!',
    art: <g strokeWidth="8" strokeLinecap="round">{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36} 50 50)`} d="M50 36V8" stroke={i % 2 ? '#fff' : '#ffe08a'} />)}<circle cx="50" cy="50" r="5" fill="#fff" stroke="#fff" /></g>,
  },
  slow: {
    ko: '천천히', word: 'Slow!',
    art: (
      <>
        <path d="M18 66C6 64 4 70 6 74H26M28 70L22 86H36L42 72M62 72L68 86H82L74 70" fill="#cdeb9a" stroke="#2f5a1e" strokeWidth="4" strokeLinejoin="round" />
        <path d="M70 60C74 38 96 38 96 54C96 66 84 70 70 70Z" fill="#cdeb9a" stroke="#2f5a1e" strokeWidth="4" />
        <path d="M14 70C14 38 30 22 46 22C62 22 78 38 78 70Z" fill="#fff" stroke="#2f5a1e" strokeWidth="4" />
        <path d="M34 68L38 48H54L58 68M38 48L32 32M54 48L60 32" fill="none" stroke="#5a8f3c" strokeWidth="4" />
        <circle cx="87" cy="52" r="3.5" fill="#26303a" />
      </>
    ),
  },
  wash: {
    ko: '씻기', word: 'Wash!',
    art: (
      <>
        <path d="M50 10C62 30 76 44 76 62C76 78 65 90 50 90C35 90 24 78 24 62C24 44 38 30 50 10Z" fill="#fff" />
        <path d="M36 62C36 72 43 79 52 79" fill="none" stroke="#3aa5dc" strokeWidth="7" strokeLinecap="round" />
        <circle cx="16" cy="28" r="9" fill="#fff" opacity=".8" />
        <circle cx="86" cy="24" r="7" fill="#fff" opacity=".8" />
      </>
    ),
  },
};

interface Props {
  gate: Gate;
  /** Shine brightly: the child needs help. */
  urgent: boolean;
  /** At the start the button waits in the corner, as on a platform. */
  corner?: boolean;
  onAct: () => void;
}

/** The one big thing to touch. The train is waiting for it. */
export function ActionButton({ gate, urgent, corner, onAct }: Props) {
  // Fish, stars, balloons, fireworks, animals, machines and pictures are touched themselves.
  if (gate.action === 'fish' || gate.action === 'star' || gate.action === 'pop' || gate.action === 'find' || gate.action === 'launch' || gate.action === 'quiz') return null;
  const { ko, word, art } = ART[gate.action];
  return (
    <button className="action" data-action={gate.action} data-urgent={urgent || undefined} data-corner={corner || undefined} onClick={onAct} aria-label={ko}>
      <svg viewBox="0 0 100 100" aria-hidden="true">{art}</svg>
      <b lang="en">{word}</b>
    </button>
  );
}
