import { useEffect } from 'react';
import { NativeEventEmitter, NativeModules } from 'react-native';
import type { Direction } from '../game';

/** Forwards hardware keyboard arrow presses (native ArrowKeyModule) to `onMove`. */
export function useArrowKeys(onMove: (dir: Direction) => void) {
  useEffect(() => {
    const emitter = new NativeEventEmitter(NativeModules.ArrowKeyModule);
    const sub = emitter.addListener('arrowKey', ({ direction }) => {
      onMove(direction);
    });
    return () => sub.remove();
  }, [onMove]);
}
