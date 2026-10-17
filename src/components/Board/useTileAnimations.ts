import { useLayoutEffect, useRef } from 'react';
import { Animated } from 'react-native';
import type { Tile } from '../../game';
import { cellLeft, cellTop } from './layout';

const SLIDE_MS = 100;

export interface TileAnim {
  tx: Animated.Value;
  ty: Animated.Value;
  scale: Animated.Value;
  opacity: Animated.Value;
}

/**
 * Keeps an Animated.Value set per tile id and plays slide / merge / fade-out
 * animations whenever the tile layout changes.
 */
export function useTileAnimations(tiles: Tile[], dying: Tile[], tileSize: number) {
  const animMap = useRef(new Map<number, TileAnim>());
  const prevPos = useRef(new Map<number, { row: number; col: number }>());
  const prevValues = useRef(new Map<number, number>());
  const cleanTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  for (const tile of [...tiles, ...dying]) {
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
    const dyingIds = new Set(dying.map(t => t.id));
    const animations: Animated.CompositeAnimation[] = [];

    for (const id of map.keys()) {
      if (!tileIds.has(id) && !dyingIds.has(id)) {
        map.delete(id);
        vals.delete(id);
        prev.delete(id);
      }
    }

    for (const tile of [...tiles, ...dying]) {
      const p = prev.get(tile.id);
      const isDying = dyingIds.has(tile.id);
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
    if (dyingIds.size > 0) {
      cleanTimer.current = setTimeout(() => {
        for (const id of dyingIds) {
          map.delete(id);
          vals.delete(id);
        }
      }, SLIDE_MS + 100);
    }
  }, [tiles, dying, tileSize]);

  return animMap.current;
}
