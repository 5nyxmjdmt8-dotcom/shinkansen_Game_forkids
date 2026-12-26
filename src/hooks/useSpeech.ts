import { useSyncExternalStore } from 'react';
import { speech } from '../lib/speech';

export const useSpeech = () => useSyncExternalStore(speech.subscribe, speech.getState);
