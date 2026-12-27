import type { ReactNode } from 'react';

const Icon = ({ children }: { children: ReactNode }) => (
  <svg className="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const SpeakerIcon = () => (
  <Icon>
    <path d="M7 19H14L25 10V38L14 29H7Z" fill="currentColor" />
    <path d="M32 18C35 21 35 27 32 30M37 12C44 18 44 30 37 36" />
  </Icon>
);
/** Three pictures to choose from. */
export const ListIcon = () => (
  <Icon>
    <rect x="5" y="7" width="16" height="15" rx="3" fill="currentColor" /><rect x="27" y="7" width="16" height="15" rx="3" fill="currentColor" /><rect x="16" y="28" width="16" height="15" rx="3" fill="currentColor" />
  </Icon>
);
export const RepeatIcon = () => (
  <Icon>
    <path d="M8 22C8 16 12 13 18 13H38M32 6L39 13L32 20M40 26C40 32 36 35 30 35H10M16 28L9 35L16 42" />
  </Icon>
);
export const WordsIcon = () => (
  <Icon>
    <path d="M5 30H13M20 30H28M35 30H43" strokeWidth="7" />
    <path d="M9 19C12 13 20 13 23 19M25 19C28 13 36 13 39 19" strokeWidth="4" />
  </Icon>
);
export const TurtleIcon = () => (
  <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M9 32C5 31 3 33 3 35H12M14 33L11 41H17L20 34M30 34L32 41H38L35 33" fill="#8dbb4e" stroke="#4f7a26" strokeWidth="2" />
    <path d="M34 30C36 21 46 20 46 27C46 32 41 34 34 34Z" fill="#8dbb4e" stroke="#4f7a26" strokeWidth="2" />
    <path d="M7 33C7 19 14 12 22 12C30 12 37 19 37 33Z" fill="#5a8f3c" stroke="#3b6426" strokeWidth="2.5" />
    <path d="M16 32L18 23L26 23L28 32M18 23L15 16M26 23L29 16" fill="none" stroke="#3b6426" strokeWidth="2" />
    <circle cx="42" cy="26" r="1.8" fill="#26303a" />
  </svg>
);
export const PlayIcon = () => (
  <Icon><path d="M15 9L38 24L15 39Z" fill="currentColor" /></Icon>
);
export const PauseIcon = () => (
  <Icon><path d="M16 11V37M32 11V37" strokeWidth="8" /></Icon>
);
export const HomeIcon = () => (
  <Icon><path d="M6 24L24 8L42 24M12 21V40H36V21" /></Icon>
);
export const MicIcon = () => (
  <Icon>
    <rect x="17" y="5" width="14" height="24" rx="7" fill="currentColor" />
    <path d="M9 22C9 40 39 40 39 22M24 36V43" />
  </Icon>
);
export const AgainIcon = () => (
  <Icon><path d="M39 25A15 15 0 1 1 34 13M35 4V14H25" /></Icon>
);
export const BackIcon = () => (
  <Icon><path d="M29 9L14 24L29 39M15 24H40" /></Icon>
);
export const LinkIcon = () => (
  <Icon><path d="M20 15H14A9 9 0 0 0 14 33H20M28 15H34A9 9 0 0 1 34 33H28M17 24H31" /></Icon>
);
