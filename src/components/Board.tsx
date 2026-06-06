import React, { useLayoutEffect, useRef } from 'react';
import {
  Animated,
  GestureResponderEvent,
  StyleSheet,
  View,
} from 'react-native';
import { Tile as TileData } from '../utils/gameLogic';
import { Tile } from './Tile';

const GAP = 8;
const SLIDE_MS = 100;

interface TileAnim {
  tx: Animated.Value;
  ty: Animated.Value;
  scale: Animated.Value;
  opacity: Animated.Value;
}

interface Props {
  tiles: TileData[];
  dying: TileData[];
  size: number;
  onSwipe: (dir: 'left' | 'right' | 'up' | 'down') => void;
}

function cellLeft(col: number, tileSize: number) { return GAP + col * (tileSize + GAP); }
function cellTop(row: number, tileSize: number) { return GAP + row * (tileSize + GAP); }

export function Board({ tiles, dying, size, onSwipe }: Props) {
  const tileSize = (size - GAP * 5) / 4;
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const animMap = useRef(new Map<number, TileAnim>());
  const prevPos = useRef(new Map<number, { row: number; col: number }>());
  const prevValues = useRef(new Map<number, number>());
  const cleanTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const dyingSet = new Set(dying.map(t => t.id));
  const allTiles = [...tiles, ...dying];

  for (const tile of allTiles) {
    if (!animMap.current.has(tile.id)) {
      animMap.current.set(tile.id, {
        tx: new Animated.Value(0),
        ty: new Animated.Value(0),
        scale: new Animated.Value(1),
        opacity: new Animated.Value(1),
      });
    }
  }

  useLayoutEffect(() => {
    const map = animMap.current;
    const prev = prevPos.current;
    const vals = prevValues.current;
    const tileIds = new Set(tiles.map(t => t.id));
    const _dyingSet = new Set(dying.map(t => t.id));
    const _allTiles = [...tiles, ...dying];
    const animations: Animated.CompositeAnimation[] = [];

    for (const id of map.keys()) {
      if (!tileIds.has(id) && !_dyingSet.has(id)) {
        map.delete(id);
        vals.delete(id);
        prev.delete(id);
      }
    }

    for (const tile of _allTiles) {
      const p = prev.get(tile.id);
      const isDying = _dyingSet.has(tile.id);
      const anim = map.get(tile.id);
      if (!anim) continue;

      if (p && (p.row !== tile.row || p.col !== tile.col)) {
        const dX = cellLeft(p.col, tileSize) - cellLeft(tile.col, tileSize);
        const dY = cellTop(p.row, tileSize) - cellTop(tile.row, tileSize);
        anim.tx.setValue(dX);
        anim.ty.setValue(dY);
        animations.push(
          Animated.timing(anim.tx, { toValue: 0, duration: SLIDE_MS, useNativeDriver: true }),
          Animated.timing(anim.ty, { toValue: 0, duration: SLIDE_MS, useNativeDriver: true }),
        );
      }

      if (isDying) {
        anim.opacity.setValue(1);
        animations.push(
          Animated.sequence([
            Animated.delay(SLIDE_MS),
            Animated.timing(anim.opacity, { toValue: 0, duration: 1, useNativeDriver: true }),
          ]),
        );
      }

      if (!isDying && p) {
        const pv = vals.get(tile.id);
        if (pv !== undefined && pv !== tile.value) {
          animations.push(
            Animated.sequence([
              Animated.delay(SLIDE_MS),
              Animated.timing(anim.scale, { toValue: 1.15, duration: 60, useNativeDriver: true }),
              Animated.spring(anim.scale, { toValue: 1, friction: 4, useNativeDriver: true }),
            ]),
          );
        }
      }
      if (!isDying) vals.set(tile.id, tile.value);
    }

    Animated.parallel(animations).start();

    for (const tile of tiles) prev.set(tile.id, { row: tile.row, col: tile.col });
    for (const id of prev.keys()) {
      if (!tileIds.has(id)) prev.delete(id);
    }

    clearTimeout(cleanTimer.current);
    if (_dyingSet.size > 0) {
      cleanTimer.current = setTimeout(() => {
        for (const id of _dyingSet) {
          map.delete(id);
          vals.delete(id);
        }
      }, SLIDE_MS + 100);
    }
  }, [tiles, dying, tileSize]);

  function onTouchStart(e: GestureResponderEvent) {
    touchStart.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
  }

  function onTouchEnd(e: GestureResponderEvent) {
    if (!touchStart.current) return;
    const dx = e.nativeEvent.pageX - touchStart.current.x;
    const dy = e.nativeEvent.pageY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    if (Math.abs(dx) > Math.abs(dy)) onSwipe(dx > 0 ? 'right' : 'left');
    else onSwipe(dy > 0 ? 'down' : 'up');
  }

  return (
    <View
      style={[styles.board, { width: size, height: size, borderRadius: size * 0.03 }]}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}>
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 4 }, (_, c) => (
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
      {allTiles.map(tile => {
        const anim = animMap.current.get(tile.id);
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
                zIndex: dyingSet.has(tile.id) ? 1 : 2,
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
    backgroundColor: '#bbada0',
  },
  cell: {
    position: 'absolute',
    backgroundColor: '#cdc1b4',
  },
  tileWrapper: {
    position: 'absolute',
  },
});
