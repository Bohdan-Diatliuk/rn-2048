import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DEFAULT_TILE_COLORS, TILE_COLORS } from '../../theme';

interface Props {
  value: number;
  size: number;
}

export function Tile({ value, size }: Props) {
  const colors = TILE_COLORS[value] ?? DEFAULT_TILE_COLORS;
  const fontSize = value >= 1024 ? size * 0.28 : value >= 128 ? size * 0.33 : size * 0.42;

  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          backgroundColor: colors.bg,
          borderRadius: size * 0.1,
        },
      ]}>
      <Text style={[styles.text, { color: colors.text, fontSize }]} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '700',
  },
});
