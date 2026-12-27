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
  window: { width: number; height: number; y: number; gap: number; /** A second row, in a double-decker. */ lowerY?: number };
  doorX: number;
  windowsEnd: number;
  /** Where the roof of a middle car is; 16 when left out. */
  top?: number;
}

/** Side views drawn after the real trains: nose profile, colours, stripes and windows. */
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
    top: 20,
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
  doctor: {
    nose: 'M0 16H214C236 12 254 15 268 26C288 42 306 56 338 62C392 68 440 76 460 92C474 106 472 116 462 121C454 126 444 126 428 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#ffd21f" />
        <path d={lead ? 'M0 0H480V60C400 54 320 40 268 22H0Z' : `M0 0H${length}V22H0Z`} fill="#ffe169" />
        <path d={lead ? 'M0 74H290C350 76 410 84 472 100V108C410 96 350 90 290 90H0Z' : `M0 74H${length}V90H0Z`} fill="#1a4fa3" />
        <path d={lead ? 'M0 96H290C350 96 410 102 474 112V116C410 106 350 101 290 101H0Z' : `M0 96H${length}V101H0Z`} fill="#1a4fa3" />
      </>
    ),
    cab: (
      <>
        <path d="M242 25C260 21 280 36 300 51C280 56 252 50 244 43Z" fill="#17232e" />
        <path d="M252 28C264 27 275 37 286 46C273 47 259 43 252 38Z" fill="#5d7f96" />
        <path d="M384 73C404 71 426 78 436 87C418 90 396 85 384 73Z" fill="#fdfbe6" stroke="#b18a00" strokeWidth="2" />
      </>
    ),
    window: { width: 11, height: 14, y: 48, gap: 30 },
    doorX: 200,
    windowsEnd: 184,
  },
  e7: {
    nose: 'M0 16H232C252 12 270 16 286 28C314 48 352 62 396 76C436 88 462 98 466 110C468 120 458 126 440 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#f7f1e3" />
        <path d={lead ? 'M0 0H480V96C420 82 350 66 304 50C270 40 240 34 200 34H0Z' : `M0 0H${length}V34H0Z`} fill="#1f7fc0" />
        <path d={lead ? 'M0 34H200C240 34 270 40 304 50C350 66 420 82 470 95V101C420 90 350 74 302 58C270 47 240 40 200 40H0Z' : `M0 34H${length}V40H0Z`} fill="#c07a3e" />
        <path d={lead ? 'M0 74H270C320 78 370 88 420 104C360 98 310 90 262 86H0Z' : `M0 74H${length}V86H0Z`} fill="#1f5fa8" />
        <path d={lead ? 'M0 88H262C310 92 350 98 390 104C340 103 300 98 258 93H0Z' : `M0 88H${length}V93H0Z`} fill="#c07a3e" />
      </>
    ),
    cab: (
      <>
        <path d="M246 22C264 18 286 31 308 47C286 52 258 48 248 40Z" fill="#17232e" />
        <path d="M256 25C268 24 280 33 292 42C278 43 263 40 256 35Z" fill="#5d7f96" />
        <path d="M352 68L390 79L384 85L356 75Z" fill="#fdfbe6" stroke="#154d7a" strokeWidth="1.5" />
        <path d="M432 90C442 100 442 114 436 125" fill="none" stroke="#154d7a" strokeOpacity=".4" strokeWidth="1.5" />
      </>
    ),
    window: { width: 11, height: 15, y: 49, gap: 20 },
    doorX: 204,
    windowsEnd: 188,
  },
  e8: {
    top: 20,
    nose: 'M0 20H190C212 14 232 11 252 15C284 22 304 42 338 56C392 70 442 84 462 98C478 108 476 117 466 121C458 126 446 126 430 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#fbfaf7" />
        <path d={lead ? 'M0 0H480V108C420 102 350 88 304 74C260 60 230 44 180 40H0Z' : `M0 0H${length}V40H0Z`} fill="#5a3490" />
        <path d={lead ? 'M0 20H252C290 24 320 50 400 72L470 98V70L340 20L200 0H0Z' : `M0 0H${length}V26H0Z`} fill="#7a50b4" />
        <path d={lead ? 'M0 40H180C230 44 260 60 304 74C350 88 420 102 476 109V115C410 112 340 98 298 84C256 70 226 52 178 47H0Z' : `M0 40H${length}V47H0Z`} fill="#ffc21f" />
        <path d={lead ? 'M0 82H210C240 88 270 98 300 108C260 104 230 96 200 90H0Z' : `M0 82H${length}V90H0Z`} fill="#f08a1d" />
      </>
    ),
    cab: (
      <>
        <path d="M230 19C248 14 276 21 316 47C292 54 262 48 244 36Z" fill="#1b1d24" />
        <path d="M247 21C262 19 280 28 298 41C280 43 262 37 250 30Z" fill="#59697a" />
        <path d="M340 60L380 71L374 78L344 68Z" fill="#fdfbe6" stroke="#3a1f63" strokeWidth="1.5" />
      </>
    ),
    window: { width: 11, height: 16, y: 54, gap: 20 },
    doorX: 176,
    windowsEnd: 160,
  },
  s500: {
    top: 20,
    nose: 'M0 20C60 16 150 16 206 18C228 14 248 20 268 30C330 56 400 82 452 100C478 109 480 117 466 121C456 125 440 126 424 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#d5dbe2" />
        <path d={lead ? 'M0 0H480V96C410 76 330 50 268 26C230 20 100 24 0 26Z' : `M0 0H${length}V26H0Z`} fill="#aeb9c6" />
        <path d={lead ? 'M0 40H190C270 48 350 80 440 106C350 96 280 78 220 74H0Z' : `M0 40H${length}V74H0Z`} fill="#5b7299" />
        <path d={lead ? 'M0 80H220C290 86 350 98 420 110C340 106 280 98 216 90H0Z' : `M0 80H${length}V90H0Z`} fill="#2347a0" />
        <path d={`M0 112H${length}V150H0Z`} fill="#8d99a6" />
      </>
    ),
    cab: (
      <>
        <path d="M206 21C228 17 250 25 274 41C250 49 220 45 210 37Z" fill="#17232e" />
        <path d="M216 24C232 22 246 29 258 37C242 40 226 37 217 32Z" fill="#6f93ac" />
        <path d="M330 62C350 66 366 72 374 80C356 80 340 74 330 62Z" fill="#fdfbe6" stroke="#5b7299" strokeWidth="2" />
      </>
    ),
    window: { width: 12, height: 14, y: 49, gap: 21 },
    doorX: 176,
    windowsEnd: 160,
  },
  s800: {
    nose: 'M0 16H236C258 13 276 20 292 34C318 54 360 66 404 80C440 91 462 102 466 112C466 122 456 126 440 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#fdfdfb" />
        <path d={lead ? 'M0 0H480V20H240C200 22 100 22 0 22Z' : `M0 0H${length}V22H0Z`} fill="#d0202e" />
        <path d={lead ? 'M0 82H250C300 82 330 70 352 74C390 84 430 98 462 108C410 106 350 96 300 92H0Z' : `M0 82H${length}V92H0Z`} fill="#d0202e" />
        <path d={lead ? 'M0 95H300C350 100 400 108 450 113C390 113 340 106 296 99H0Z' : `M0 95H${length}V99H0Z`} fill="#c9a24a" />
      </>
    ),
    cab: (
      <>
        <path d="M248 24C264 20 286 32 306 48C284 54 260 50 250 42Z" fill="#17232e" />
        <path d="M258 27C270 26 282 35 291 43C278 44 264 41 258 36Z" fill="#5d7f96" />
        <path d="M322 57C334 60 342 66 344 76C332 74 322 68 322 57Z" fill="#fdfbe6" stroke="#8b939b" strokeWidth="2" />
        <path d="M344 65C354 68 361 73 362 81C351 79 344 74 344 65Z" fill="#fdfbe6" stroke="#8b939b" strokeWidth="2" />
      </>
    ),
    window: { width: 12, height: 15, y: 47, gap: 24 },
    doorX: 204,
    windowsEnd: 188,
  },
  s0: {
    nose: 'M0 16H250C280 14 304 22 326 38C352 52 392 58 424 68C452 78 464 92 464 104C464 118 452 126 434 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#f7f3e8" />
        <path d={lead ? 'M0 42H270C300 46 330 54 372 64C396 70 404 78 396 84C360 76 320 72 280 72H0Z' : `M0 42H${length}V72H0Z`} fill="#1f4f9c" />
        <path d={lead ? 'M0 102H400C430 102 452 106 480 112V150H0Z' : `M0 102H${length}V150H0Z`} fill="#1f4f9c" />
        {lead && <circle cx="456" cy="92" r="17" fill="#dfe4e8" />}
      </>
    ),
    cab: (
      <>
        <path d="M268 24C286 20 306 30 326 45C304 51 278 49 268 41Z" fill="#17232e" />
        <path d="M277 27C290 25 303 33 314 42C300 44 285 42 278 37Z" fill="#5d7f96" />
        <circle cx="404" cy="77" r="8" fill="#fdfbe6" stroke="#7b8590" strokeWidth="2.5" />
      </>
    ),
    window: { width: 13, height: 15, y: 49, gap: 22 },
    doorX: 214,
    windowsEnd: 198,
  },
  s100: {
    nose: 'M0 16H216C240 12 262 18 282 32C320 56 380 74 430 92C460 102 470 110 466 118C460 126 446 126 430 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#fbfbf8" />
        <path d={lead ? 'M0 70H290C340 78 400 92 452 108C400 102 340 92 286 86H0Z' : `M0 70H${length}V86H0Z`} fill="#2458a8" />
        <path d={lead ? 'M0 90H284C330 95 380 102 430 110C380 108 330 101 280 95H0Z' : `M0 90H${length}V95H0Z`} fill="#2458a8" />
      </>
    ),
    cab: (
      <>
        <path d="M246 23C264 20 284 36 304 50C282 55 256 50 248 42Z" fill="#17232e" />
        <path d="M255 26C267 25 279 36 291 45C278 47 262 43 256 37Z" fill="#5d7f96" />
        <path d="M352 69L394 82L390 88L356 77Z" fill="#fdfbe6" stroke="#2458a8" strokeWidth="1.5" />
      </>
    ),
    window: { width: 17, height: 15, y: 47, gap: 25 },
    doorX: 204,
    windowsEnd: 188,
  },
  s200: {
    nose: 'M0 16H250C280 14 304 22 326 38C352 52 392 58 424 68C452 78 464 92 464 104C464 118 452 126 434 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#f7f3e8" />
        <path d={lead ? 'M0 42H270C300 46 330 54 372 64C396 70 404 78 396 84C360 76 320 72 280 72H0Z' : `M0 42H${length}V72H0Z`} fill="#1f7a4d" />
        <path d={lead ? 'M0 102H400C430 102 452 106 480 112V150H0Z' : `M0 102H${length}V150H0Z`} fill="#1f7a4d" />
        {lead && <circle cx="456" cy="92" r="17" fill="#dfe4e8" />}
      </>
    ),
    cab: (
      <>
        <path d="M268 24C286 20 306 30 326 45C304 51 278 49 268 41Z" fill="#17232e" />
        <path d="M277 27C290 25 303 33 314 42C300 44 285 42 278 37Z" fill="#5d7f96" />
        <circle cx="404" cy="77" r="8" fill="#fdfbe6" stroke="#7b8590" strokeWidth="2.5" />
      </>
    ),
    window: { width: 13, height: 15, y: 49, gap: 22 },
    doorX: 214,
    windowsEnd: 198,
  },
  e2: {
    nose: 'M0 16H222C246 12 266 17 284 29C310 48 350 58 396 72C444 86 466 100 468 112C466 122 456 126 440 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#fbfbfd" />
        <path d={lead ? 'M0 80H270C340 84 410 96 480 112V150H0Z' : `M0 80H${length}V150H0Z`} fill="#27376f" />
        <path d={lead ? 'M0 73H270C340 77 410 88 474 104V112C410 96 340 84 270 80H0Z' : `M0 73H${length}V80H0Z`} fill="#e0407a" />
      </>
    ),
    cab: (
      <>
        <path d="M246 22C264 19 284 32 304 48C282 53 256 49 248 40Z" fill="#17232e" />
        <path d="M255 25C267 24 279 34 290 43C277 45 262 41 256 35Z" fill="#5d7f96" />
        <path d="M350 61C370 62 388 69 396 77C376 77 358 72 350 61Z" fill="#fdfbe6" stroke="#8b939b" strokeWidth="2" />
      </>
    ),
    window: { width: 11, height: 15, y: 47, gap: 20 },
    doorX: 200,
    windowsEnd: 184,
  },
  e4: {
    nose: 'M0 0H190C226 -2 250 10 274 30C306 56 340 62 388 74C438 86 464 98 468 110C468 121 458 126 440 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#fbfbfd" />
        <path d={lead ? 'M0 80H270C340 84 410 96 480 112V150H0Z' : `M0 80H${length}V150H0Z`} fill="#2b3f93" />
        <path d={lead ? 'M0 70H270C340 74 410 86 474 102V112C410 96 340 84 270 80H0Z' : `M0 70H${length}V80H0Z`} fill="#ffd21f" />
      </>
    ),
    cab: (
      <>
        <path d="M226 14C248 12 272 32 296 52C268 56 238 48 228 36Z" fill="#17232e" />
        <path d="M236 18C250 17 268 32 281 45C264 48 244 42 237 34Z" fill="#5d7f96" />
        <path d="M346 66C366 67 384 73 392 81C372 82 354 77 346 66Z" fill="#fdfbe6" stroke="#8b939b" strokeWidth="2" />
      </>
    ),
    window: { width: 12, height: 14, y: 20, gap: 21, lowerY: 88 },
    doorX: 188,
    windowsEnd: 172,
    top: 0,
  },
  s700: {
    nose: 'M0 16H214C236 12 254 15 268 26C288 42 306 56 338 62C392 68 440 76 460 92C474 106 472 116 462 121C454 126 444 126 428 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#c6cbd1" />
        <path d={lead ? 'M0 40H232C270 50 300 62 330 72H0Z' : `M0 40H${length}V72H0Z`} fill="#3a3f47" />
        <path d={lead ? 'M0 77H330C380 80 426 88 466 102V108C420 95 376 87 326 85H0Z' : `M0 77H${length}V85H0Z`} fill="#ffc21f" />
      </>
    ),
    cab: (
      <>
        <path d="M242 25C260 21 280 36 300 51C280 56 252 50 244 43Z" fill="#17232e" />
        <path d="M252 28C264 27 275 37 286 46C273 47 259 43 252 38Z" fill="#5d7f96" />
        <path d="M376 72C396 70 418 77 428 86C410 89 388 84 376 72Z" fill="#fdfbe6" stroke="#6b727a" strokeWidth="2" />
      </>
    ),
    window: { width: 12, height: 14, y: 49, gap: 21 },
    doorX: 200,
    windowsEnd: 184,
  },
  n700: {
    nose: 'M0 16H206C228 12 248 13 264 22C288 36 300 50 330 56C384 62 432 72 456 88C474 101 474 114 464 120C456 126 444 126 428 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#d3e6ee" />
        <path d={lead ? 'M0 78H290C350 80 410 88 464 100V104C410 95 350 88 286 87H0Z' : `M0 78H${length}V87H0Z`} fill="#24427a" />
        <path d={lead ? 'M0 90H284C340 91 390 96 440 104C390 100 340 94 282 93H0Z' : `M0 90H${length}V93H0Z`} fill="#c9a24a" />
      </>
    ),
    cab: (
      <>
        <path d="M238 24C256 20 276 34 298 49C276 53 248 48 240 42Z" fill="#17232e" />
        <path d="M248 27C260 26 272 36 283 44C270 45 256 41 249 37Z" fill="#5d7f96" />
        <path d="M372 68C392 66 414 72 424 80C406 84 384 80 372 68Z" fill="#fdfbe6" stroke="#7f9bb0" strokeWidth="2" />
      </>
    ),
    window: { width: 11, height: 16, y: 47, gap: 21 },
    doorX: 194,
    windowsEnd: 178,
  },
  alfa: {
    nose: 'M0 18H150C176 10 198 12 214 22C240 40 290 54 350 70C410 86 462 104 474 114C476 122 462 126 440 126H0Z',
    livery: (length, lead) => (
      <>
        <rect width={length} height="150" fill="#e3e9ec" />
        <path d={lead ? 'M0 0H480V120C400 92 310 70 240 48C200 34 100 32 0 32Z' : `M0 18H${length}V32H0Z`} fill="#b9c6cc" />
        <path d={lead ? 'M0 74H140C220 66 300 78 460 116C340 100 240 84 150 84H0Z' : `M0 74H${length}V84H0Z`} fill="#3fb05a" />
        <path d={lead ? 'M0 90H150C230 92 320 104 420 118C320 114 230 102 140 97H0Z' : `M0 90H${length}V97H0Z`} fill="#1f8a5a" />
      </>
    ),
    cab: (
      <>
        <path d="M168 18C186 14 206 25 226 42C204 48 180 43 170 35Z" fill="#17232e" />
        <path d="M177 21C190 19 203 28 213 37C200 40 184 37 178 32Z" fill="#5d7f96" />
        <path d="M300 60L344 72L338 78L304 67Z" fill="#fdfbe6" stroke="#5f7580" strokeWidth="1.5" />
      </>
    ),
    window: { width: 9, height: 12, y: 46, gap: 20 },
    doorX: 122,
    windowsEnd: 106,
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
  const { width, height, y, gap, lowerY } = design.window;
  const count = Math.floor((to - from) / gap);
  return (
    <>
      {[y, lowerY].map((row) => row !== undefined && Array.from({ length: count }, (_, i) => (
        <rect key={`${row}-${i}`} x={from + i * gap} y={row} width={width} height={height} rx="4" fill={lit ? '#ffe08a' : row === lowerY ? '#c9d8ea' : '#2b3b4a'} />
      )))}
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
        {lead ? <path d={design.nose} /> : <rect y={design.top ?? 16} width={length} height={126 - (design.top ?? 16)} rx="5" />}
      </clipPath>
      {!lead && (
        <g fill="none" stroke="#55616c" strokeWidth="3" strokeLinejoin="round" transform={`translate(0 ${(design.top ?? 16) - 16})`}>
          <path d="M236 18L216 4L250 -10M238 -10H264" />
          <rect x="196" y="11" width="68" height="8" rx="3" fill="#8b97a3" stroke="none" />
        </g>
      )}
      <Bogie x={64} />
      <Bogie x={lead ? 330 : length - 64} />
      <g clipPath={`url(#${clip})`}>
        {design.livery(length, lead)}
        <rect y="108" width={length} height="1.5" fill="#1c2b38" opacity=".18" />
        <rect y={(design.top ?? 16) - 2} width={length} height="9" fill="#fff" opacity=".28" />
      </g>
      {/* Keeps a white nose from melting into a white background. */}
      {lead && <path d={design.nose} fill="none" stroke="#1c2b38" strokeOpacity=".22" strokeWidth="2" />}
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

/** Leading cars back to back, or two whole trains with `friend` coupled on behind. */
export function TrainSet({ trains }: { trains: TrainId[] }) {
  return (
    <svg className="train-set" viewBox={`0 -4 ${trains.length * 972} 154`} aria-hidden="true">
      {trains.map((train, i) => (
        <g key={i} transform={`translate(${i * 972} 0)`}>
          {/* Turned round here: inside another svg, 'tail' would turn about the wrong point. */}
          <g transform="translate(480 0) scale(-1 1)"><TrainCar train={train} kind="lead" /></g>
          <g transform="translate(484 0)"><TrainCar train={train} kind="lead" /></g>
        </g>
      ))}
    </svg>
  );
}

const FRONTS: Record<TrainId, ReactNode> = {
  e5: (
    <>
      <rect width="160" height="150" fill="#f7f9f8" />
      <path d="M0 0H160V84C140 82 128 88 116 98C98 108 62 108 44 98C32 88 20 82 0 84Z" fill="#00936c" />
      <path d="M0 82C20 80 32 86 44 96L40 99C30 91 18 87 0 89ZM160 82C140 80 128 86 116 96L120 99C130 91 142 87 160 89Z" fill="#e5237e" />
      <path d="M48 62C44 84 54 98 80 98C106 98 116 84 112 62C104 52 56 52 48 62Z" fill="#12ab81" />
    </>
  ),
  e6: (
    <>
      <rect width="160" height="150" fill="#f6f7f9" />
      <path d="M0 0H160V44C136 48 128 66 122 98C110 108 50 108 38 98C32 66 24 48 0 44Z" fill="#cf1231" />
      <path d="M0 44C24 48 32 66 38 98L30 96C24 70 18 56 0 52ZM160 44C136 48 128 66 122 98L130 96C136 70 142 56 160 52Z" fill="#aeb6c0" />
    </>
  ),
  n700s: (
    <>
      <rect width="160" height="150" fill="#fbfcfe" />
      <path d="M0 116C40 110 120 110 160 116V150H0Z" fill="#7b8590" />
      <path d="M0 78L30 82V90L0 88ZM160 78L130 82V90L160 88Z" fill="#1a4fa3" />
      <path d="M46 64C42 90 54 104 80 104C106 104 118 90 114 64" fill="none" stroke="#c9d3de" strokeWidth="3" />
    </>
  ),
  doctor: (
    <>
      <rect width="160" height="150" fill="#ffd21f" />
      <path d="M0 72C40 80 52 92 80 92S120 80 160 72V86C120 96 108 106 80 106S40 96 0 86Z" fill="#1a4fa3" />
      <path d="M0 92C40 102 52 112 80 112S120 102 160 92V97C120 107 108 117 80 117S40 107 0 97Z" fill="#1a4fa3" />
    </>
  ),
  e7: (
    <>
      <rect width="160" height="150" fill="#f7f1e3" />
      <path d="M0 0H160V62C134 66 120 80 112 100C100 108 60 108 48 100C40 80 26 66 0 62Z" fill="#1f7fc0" />
      <path d="M0 62C26 66 40 80 48 100L41 99C34 82 22 72 0 69ZM160 62C134 66 120 80 112 100L119 99C126 82 138 72 160 69Z" fill="#c07a3e" />
    </>
  ),
  e8: (
    <>
      <rect width="160" height="150" fill="#fbfaf7" />
      <path d="M0 0H160V54C136 60 126 78 118 102C106 110 54 110 42 102C34 78 24 60 0 54Z" fill="#5a3490" />
      <path d="M0 54C24 60 34 78 42 102L34 100C27 80 18 68 0 62ZM160 54C136 60 126 78 118 102L126 100C133 80 142 68 160 62Z" fill="#ffc21f" />
    </>
  ),
  s500: (
    <>
      <rect width="160" height="150" fill="#d5dbe2" />
      <path d="M0 60C30 66 44 88 56 108C40 104 20 94 0 92ZM160 60C130 66 116 88 104 108C120 104 140 94 160 92Z" fill="#5b7299" />
      <path d="M58 60C54 86 64 106 80 106S106 86 102 60C92 54 68 54 58 60Z" fill="#c2cbd5" />
      <path d="M0 98C20 100 38 108 50 114H0ZM160 98C140 100 122 108 110 114H160Z" fill="#2347a0" />
    </>
  ),
  s800: (
    <>
      <rect width="160" height="150" fill="#fdfdfb" />
      <path d="M20 12H140V22C110 14 50 14 20 22Z" fill="#d0202e" />
      <path d="M0 92C40 98 60 104 80 104S120 98 160 92V102C120 108 100 114 80 114S40 108 0 102Z" fill="#d0202e" />
      <path d="M0 106C40 112 60 118 80 118S120 112 160 106V110C120 116 100 122 80 122S40 116 0 110Z" fill="#c9a24a" />
    </>
  ),
  s0: (
    <>
      <rect width="160" height="150" fill="#f7f3e8" />
      <path d="M0 34H160V62C130 66 116 72 80 72S30 66 0 62Z" fill="#1f4f9c" />
      <path d="M0 106H160V150H0Z" fill="#1f4f9c" />
      <circle cx="80" cy="86" r="22" fill="#dfe4e8" stroke="#aab4bd" strokeWidth="2" />
    </>
  ),
  s200: (
    <>
      <rect width="160" height="150" fill="#f7f3e8" />
      <path d="M0 34H160V62C130 66 116 72 80 72S30 66 0 62Z" fill="#1f7a4d" />
      <path d="M0 106H160V150H0Z" fill="#1f7a4d" />
      <circle cx="80" cy="86" r="22" fill="#dfe4e8" stroke="#aab4bd" strokeWidth="2" />
    </>
  ),
  s100: (
    <>
      <rect width="160" height="150" fill="#fbfbf8" />
      <path d="M0 82C40 90 56 98 80 98S120 90 160 82V94C120 104 104 110 80 110S40 104 0 94Z" fill="#2458a8" />
      <path d="M0 98C40 108 56 114 80 114S120 108 160 98V102C120 112 104 118 80 118S40 112 0 102Z" fill="#2458a8" />
    </>
  ),
  e2: (
    <>
      <rect width="160" height="150" fill="#fbfbfd" />
      <path d="M0 90C40 98 120 98 160 90V150H0Z" fill="#27376f" />
      <path d="M0 83C40 91 120 91 160 83V91C120 99 40 99 0 91Z" fill="#e0407a" />
    </>
  ),
  e4: (
    <>
      <rect width="160" height="150" fill="#fbfbfd" />
      <path d="M0 92C40 100 120 100 160 92V150H0Z" fill="#2b3f93" />
      <path d="M0 80C40 88 120 88 160 80V92C120 100 40 100 0 92Z" fill="#ffd21f" />
    </>
  ),
  s700: (
    <>
      <rect width="160" height="150" fill="#c6cbd1" />
      <path d="M0 40H38C44 60 40 72 30 78H0ZM160 40H122C116 60 120 72 130 78H160Z" fill="#3a3f47" />
      <path d="M0 90C40 98 120 98 160 90V98C120 106 40 106 0 98Z" fill="#ffc21f" />
    </>
  ),
  n700: (
    <>
      <rect width="160" height="150" fill="#d3e6ee" />
      <path d="M0 90C40 100 120 100 160 90V98C120 108 40 108 0 98Z" fill="#24427a" />
      <path d="M0 102C40 112 120 112 160 102V105C120 115 40 115 0 105Z" fill="#c9a24a" />
    </>
  ),
  alfa: (
    <>
      <rect width="160" height="150" fill="#e3e9ec" />
      <path d="M0 70C34 74 48 90 58 112C40 104 20 96 0 94ZM160 70C126 74 112 90 102 112C120 104 140 96 160 94Z" fill="#3fb05a" />
      <path d="M0 100C20 102 40 110 52 118H0ZM160 100C140 102 120 110 108 118H160Z" fill="#1f8a5a" />
    </>
  ),
};

/** Front views, simplified from the real cab fronts. */
export function TrainFront({ train }: { train: TrainId }) {
  const outline = 'M80 10C116 10 134 34 138 74C141 104 138 126 128 136H32C22 126 19 104 22 74C26 34 44 10 80 10Z';
  const clip = useId();
  return (
    <svg className="train-front" viewBox="0 0 160 150" aria-hidden="true">
      <clipPath id={clip}><path d={outline} /></clipPath>
      <rect x="34" y="130" width="92" height="12" rx="4" fill="#4a5560" />
      <g clipPath={`url(#${clip})`}>
        {FRONTS[train]}
      </g>
      <path d="M52 34C62 24 98 24 108 34C112 42 110 50 104 54C90 48 70 48 56 54C50 50 48 42 52 34Z" fill="#17232e" />
      <path d="M58 36C66 30 82 29 90 30L78 43C70 43 62 45 58 47C55 43 55 39 58 36Z" fill="#5d7f96" />
      {[1, -1].map((side) => (
        <path
          key={side}
          transform={side < 0 ? 'translate(160 0) scale(-1 1)' : undefined}
          d={train === 'e6' || train === 'e8' ? 'M34 64L46 70L48 80L38 76Z' : 'M32 72C42 72 48 78 50 86C40 88 33 82 32 72Z'}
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
