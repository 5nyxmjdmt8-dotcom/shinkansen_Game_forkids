import { useId, type ReactNode } from 'react';
import type { TrainId } from '../../lib/content';

export type CarKind = 'lead' | 'middle' | 'tail';

export const CAR_LENGTH: Record<CarKind, number> = { lead: 480, middle: 360, tail: 480 };
/** Every car is drawn in a box this tall with the rail along its bottom edge. */
export const CAR_HEIGHT = 150;

interface Design {
  nose: string;
  /** Painted inside the body outline of any car; `length` is the car's length. */
  livery: (length: number, lead: boolean) => ReactNode;
  /** Cab glass, lamps and other details of the leading car. */
  cab: ReactNode;
  window: { width: number; height: number; y: number; gap: number };
  doorX: number;
  windowsEnd: number;
}

/** Side views drawn from the real E5, E6 and N700S: nose profile, colours, stripes and windows. */
const DESIGNS: Record<TrainId, Design> = {
  e5: {
    nose: 'M0 16H186C204 12 220 11 234 15C262 24 280 41 312 50C368 60 428 72 458 86C478 96 481 108 472 115C464 122 450 126 432 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#f7f9f8" />
        <path
          d={lead ? 'M0 0H480V103C430 108 380 108 344 98C306 86 280 78 232 78H0Z' : `M0 0H${length}V78H0Z`}
          fill="#00936c"
        />
        <path
          d={lead ? 'M0 0H480V80C430 66 370 58 312 48C280 40 262 26 234 22C200 20 100 26 0 26Z' : `M0 0H${length}V26H0Z`}
          fill="#12ab81"
        />
        <path
          d={lead ? 'M0 76H232C282 76 310 85 344 97C306 91 280 83 232 83H0Z' : `M0 76H${length}V83H0Z`}
          fill="#e5237e"
        />
      </>
    ),
    cab: (
      <>
        <path d="M222 22C240 18 262 28 292 47C268 50 236 46 224 38Z" fill="#17232e" />
        <path d="M232 24C246 22 262 31 276 41C262 41 246 37 234 32Z" fill="#5d7f96" />
        <path d="M326 60L366 67L358 73L332 67Z" fill="#fdfbe6" stroke="#0c6d52" strokeWidth="1.5" />
        <path d="M428 74C438 88 440 106 434 125" fill="none" stroke="#06694e" strokeOpacity=".4" strokeWidth="1.5" />
      </>
    ),
    window: { width: 11, height: 15, y: 46, gap: 20 },
    doorX: 184,
    windowsEnd: 168,
  },
  e6: {
    nose: 'M0 20H180C200 14 220 10 240 13C274 19 296 38 330 52C384 64 438 78 462 92C480 103 479 114 469 119C460 125 448 126 430 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#f6f7f9" />
        {lead ? (
          <>
            <path d="M0 0H480V104C420 106 360 104 316 95C276 86 232 80 178 73C222 74 256 74 284 70C262 48 226 31 174 31H0Z" fill="#cf1231" />
            <path d="M0 31H174C226 31 262 48 284 70L268 71C246 52 218 38 172 37H0Z" fill="#aeb6c0" />
            <path d="M250 13C290 20 320 44 336 54C390 66 440 80 470 96V70L340 30Z" fill="#e63a50" opacity=".55" />
          </>
        ) : (
          <>
            <path d={`M0 0H${length}V31H0Z`} fill="#cf1231" />
            <path d={`M0 31H${length}V37H0Z`} fill="#aeb6c0" />
          </>
        )}
        <path d={lead ? 'M0 76H178L200 81H0Z' : `M0 76H${length}V81H0Z`} fill="#aeb6c0" />
      </>
    ),
    cab: (
      <>
        <path d="M218 18C236 12 262 18 306 44C284 52 252 46 232 34Z" fill="#1b1d24" />
        <path d="M236 20C252 18 270 27 288 39C270 40 252 34 240 28Z" fill="#59697a" />
        <path d="M250 55L280 58L288 68L268 68Z" fill="#1b1d24" />
        <path d="M258 58L277 60L281 65L270 65Z" fill="#fdfbe6" />
        <path d="M430 76C440 90 442 108 436 125" fill="none" stroke="#7d0a1d" strokeOpacity=".4" strokeWidth="1.5" />
      </>
    ),
    window: { width: 11, height: 17, y: 46, gap: 20 },
    doorX: 176,
    windowsEnd: 160,
  },
  n700s: {
    nose: 'M0 16H206C228 12 248 13 264 22C288 36 300 50 330 56C384 62 432 72 456 88C474 101 474 114 464 120C456 126 444 126 428 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#fbfcfe" />
        <path d={lead ? 'M0 112H300C360 112 420 108 480 104V150H0Z' : `M0 112H${length}V150H0Z`} fill="#7b8590" />
        <path d={lead ? 'M0 76H274C262 82 248 86 228 86H0Z' : `M0 76H${length}V86H0Z`} fill="#1a4fa3" />
        <path d={lead ? 'M0 90H214L206 94H0Z' : `M0 90H${length}V94H0Z`} fill="#1a4fa3" />
        {lead && <path d="M300 60C340 80 400 92 462 96" fill="none" stroke="#c9d3de" strokeWidth="3" />}
      </>
    ),
    cab: (
      <>
        <path d="M238 24C256 20 276 34 298 49C276 53 248 48 240 42Z" fill="#17232e" />
        <path d="M248 27C260 26 272 36 283 44C270 45 256 41 249 37Z" fill="#5d7f96" />
        <path d="M372 70C392 68 414 74 424 82C406 86 384 82 372 70Z" fill="#fdfbe6" stroke="#8fa5bd" strokeWidth="2" />
      </>
    ),
    window: { width: 11, height: 16, y: 47, gap: 21 },
    doorX: 194,
    windowsEnd: 178,
  },
};

function Bogie({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 34} y="120" width="68" height="13" rx="5" fill="#4a5560" />
      {[-20, 20].map((dx) => (
        <g key={dx}>
          <circle cx={x + dx} cy="134" r="12" fill="#2e3740" />
          <circle cx={x + dx} cy="134" r="5" fill="#9aa6b1" />
        </g>
      ))}
    </g>
  );
}

function Windows({ design, from, to, lit }: { design: Design; from: number; to: number; lit?: boolean }) {
  const { width, height, y, gap } = design.window;
  const count = Math.floor((to - from) / gap);
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <rect key={i} x={from + i * gap} y={y} width={width} height={height} rx="4" fill={lit ? '#ffe08a' : '#2b3b4a'} />
      ))}
    </>
  );
}

const Door = ({ x }: { x: number }) => (
  <g>
    <rect x={x} y="40" width="22" height="66" rx="4" fill="none" stroke="#1c2b38" strokeOpacity=".35" strokeWidth="1.8" />
    <rect x={x + 7} y="48" width="8" height="15" rx="3" fill="#2b3b4a" />
  </g>
);

interface CarProps {
  train: TrainId;
  kind: CarKind;
  lit?: boolean;
}

export function TrainCar({ train, kind, lit }: CarProps) {
  const clip = useId();
  const design = DESIGNS[train];
  const length = CAR_LENGTH[kind];
  const lead = kind !== 'middle';
  return (
    <svg
      viewBox={`0 0 ${length} ${CAR_HEIGHT}`}
      width={length}
      height={CAR_HEIGHT}
      style={{ transform: kind === 'tail' ? 'scaleX(-1)' : undefined, overflow: 'visible', display: 'block' }}
      aria-hidden="true"
    >
      <clipPath id={clip}>
        {lead ? <path d={design.nose} /> : <rect y={train === 'e6' ? 20 : 16} width={length} height="110" rx="5" />}
      </clipPath>
      {!lead && (
        <g fill="none" stroke="#55616c" strokeWidth="3" strokeLinejoin="round">
          <path d="M236 18L216 4L250 -10M238 -10H264" />
          <rect x="196" y="11" width="68" height="8" rx="3" fill="#8b97a3" stroke="none" />
        </g>
      )}
      <Bogie x={64} />
      <Bogie x={lead ? 330 : length - 64} />
      <g clipPath={`url(#${clip})`}>
        {design.livery(length, lead)}
        <rect y="108" width={length} height="1.5" fill="#1c2b38" opacity=".18" />
        <rect y="14" width={length} height="9" fill="#fff" opacity=".28" />
      </g>
      {lead ? (
        <>
          <Windows design={design} from={16} to={design.windowsEnd} lit={lit} />
          <Door x={design.doorX} />
          {design.cab}
        </>
      ) : (
        <>
          <Door x={12} />
          <Windows design={design} from={48} to={length - 44} lit={lit} />
          <Door x={length - 34} />
        </>
      )}
    </svg>
  );
}

/** The leading car with one coach behind it, for menus. */
export function TrainSide({ train }: { train: TrainId }) {
  return (
    <div className="train-side" aria-hidden="true">
      <svg viewBox="0 -12 846 162">
        <TrainCar train={train} kind="middle" />
        <svg x="366" y="0" width="480" height="150" overflow="visible">
          <TrainCar train={train} kind="lead" />
        </svg>
      </svg>
    </div>
  );
}

/** Front views, simplified from the real cab fronts. */
export function TrainFront({ train }: { train: TrainId }) {
  const outline = 'M80 10C116 10 134 34 138 74C141 104 138 126 128 136H32C22 126 19 104 22 74C26 34 44 10 80 10Z';
  const clip = useId();
  return (
    <svg className="train-front" viewBox="0 0 160 150" aria-hidden="true">
      <clipPath id={clip}><path d={outline} /></clipPath>
      <rect x="34" y="130" width="92" height="12" rx="4" fill="#4a5560" />
      <g clipPath={`url(#${clip})`}>
        {train === 'e5' && (
          <>
            <rect width="160" height="150" fill="#f7f9f8" />
            <path d="M0 0H160V84C140 82 128 88 116 98C98 108 62 108 44 98C32 88 20 82 0 84Z" fill="#00936c" />
            <path d="M0 82C20 80 32 86 44 96L40 99C30 91 18 87 0 89ZM160 82C140 80 128 86 116 96L120 99C130 91 142 87 160 89Z" fill="#e5237e" />
            <path d="M48 62C44 84 54 98 80 98C106 98 116 84 112 62C104 52 56 52 48 62Z" fill="#12ab81" />
          </>
        )}
        {train === 'e6' && (
          <>
            <rect width="160" height="150" fill="#f6f7f9" />
            <path d="M0 0H160V44C136 48 128 66 122 98C110 108 50 108 38 98C32 66 24 48 0 44Z" fill="#cf1231" />
            <path d="M0 44C24 48 32 66 38 98L30 96C24 70 18 56 0 52ZM160 44C136 48 128 66 122 98L130 96C136 70 142 56 160 52Z" fill="#aeb6c0" />
          </>
        )}
        {train === 'n700s' && (
          <>
            <rect width="160" height="150" fill="#fbfcfe" />
            <path d="M0 116C40 110 120 110 160 116V150H0Z" fill="#7b8590" />
            <path d="M0 78L30 82V90L0 88ZM160 78L130 82V90L160 88Z" fill="#1a4fa3" />
            <path d="M46 64C42 90 54 104 80 104C106 104 118 90 114 64" fill="none" stroke="#c9d3de" strokeWidth="3" />
          </>
        )}
      </g>
      <path d="M52 34C62 24 98 24 108 34C112 42 110 50 104 54C90 48 70 48 56 54C50 50 48 42 52 34Z" fill="#17232e" />
      <path d="M58 36C66 30 82 29 90 30L78 43C70 43 62 45 58 47C55 43 55 39 58 36Z" fill="#5d7f96" />
      {[1, -1].map((side) => (
        <path
          key={side}
          transform={side < 0 ? 'translate(160 0) scale(-1 1)' : undefined}
          d={train === 'e6' ? 'M34 64L46 70L48 80L38 76Z' : 'M32 72C42 72 48 78 50 86C40 88 33 82 32 72Z'}
          fill="#fdfbe6"
          stroke={train === 'e6' ? '#1b1d24' : '#5f7488'}
          strokeWidth="3"
        />
      ))}
      <path d={outline} fill="none" stroke="#1c2b38" strokeOpacity=".25" strokeWidth="2" />
      <path d="M70 120H90" stroke="#1c2b38" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
