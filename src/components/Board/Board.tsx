import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { BOARD_SIZE } from '../../game';
import type { Direction, Tile as TileData } from '../../game';
import { colors } from '../../theme';
import { Tile } from '../Tile';
import { GAP, cellLeft, cellTop } from './layout';
import { useSwipe } from './useSwipe';
import { useTileAnimations } from './useTileAnimations';

interface Props {
  tiles: TileData[];
  dying: TileData[];
  size: number;
  onSwipe: (dir: Direction) => void;
}

export function Board({ tiles, dying, size, onSwipe }: Props) {
  const tileSize = (size - GAP * (BOARD_SIZE + 1)) / BOARD_SIZE;
  const animMap = useTileAnimations(tiles, dying, tileSize);
  const swipeHandlers = useSwipe(onSwipe);

  const dyingIds = new Set(dying.map(t => t.id));

  return (
    <View
      style={[styles.board, { width: size, height: size, borderRadius: size * 0.03 }]}
      {...swipeHandlers}>
      {Array.from({ length: BOARD_SIZE }, (_, r) =>
        Array.from({ length: BOARD_SIZE }, (_, c) => (
          <View
            key={`bg-${r}-${c}`}
            style={[
              styles.cell,
              {
                left: cellLeft(c, tileSize),
                top: cellTop(r, tileSize),
                width: tileSize,
                height: tileSize,
                borderRadius: tileSize * 0.1,
              },
            ]}
          />
        )),
      )}
      {[...tiles, ...dying].map(tile => {
        const anim = animMap.get(tile.id);
        if (!anim) return null;
        return (
          <Animated.View
            key={tile.id}
            style={[
              styles.tileWrapper,
              {
                left: cellLeft(tile.col, tileSize),
                top: cellTop(tile.row, tileSize),
                width: tileSize,
                height: tileSize,
                zIndex: dyingIds.has(tile.id) ? 1 : 2,
                opacity: anim.opacity,
                transform: [
                  { translateX: anim.tx },
                  { translateY: anim.ty },
                  { scale: anim.scale },
                ],
              },
            ]}>
            <Tile value={tile.value} size={tileSize} />
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    backgroundColor: colors.board,
  },
  cell: {
    position: 'absolute',
    backgroundColor: colors.cell,
  },
  tileWrapper: {
    position: 'absolute',
  },
});
