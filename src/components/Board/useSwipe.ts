import { useRef } from 'react';
import type { GestureResponderEvent } from 'react-native';
import type { Direction } from '../../game';

const MIN_SWIPE_DISTANCE = 10;

export function useSwipe(onSwipe: (dir: Direction) => void) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function onTouchStart(e: GestureResponderEvent) {
    touchStart.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
  }

  function onTouchEnd(e: GestureResponderEvent) {
    if (!touchStart.current) return;
    const dx = e.nativeEvent.pageX - touchStart.current.x;
    const dy = e.nativeEvent.pageY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < MIN_SWIPE_DISTANCE && Math.abs(dy) < MIN_SWIPE_DISTANCE) return;
    if (Math.abs(dx) > Math.abs(dy)) onSwipe(dx > 0 ? 'right' : 'left');
    else onSwipe(dy > 0 ? 'down' : 'up');
  }

  return { onTouchStart, onTouchEnd };
}
