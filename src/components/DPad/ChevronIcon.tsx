import React from 'react';
import { View } from 'react-native';
import type { Direction } from '../../game';

const ROTATE: Record<Direction, string> = {
  up: '-45deg',
  right: '45deg',
  down: '135deg',
  left: '-135deg',
};

interface Props {
  direction: Direction;
  size: number;
  color: string;
}

export function ChevronIcon({ direction, size, color }: Props) {
  const s = size * 0.38;
  const t = Math.max(2, Math.round(size * 0.1));
  return (
    <View style={{
      width: s,
      height: s,
      borderTopWidth: t,
      borderRightWidth: t,
      borderColor: color,
      transform: [{ rotate: ROTATE[direction] }],
    }} />
  );
}
