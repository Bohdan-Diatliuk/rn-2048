import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TILE_COLORS } from '../utils/gameLogic';

interface Props {
  value: number;
  size: number;
}

export function Tile({ value, size }: Props) {
  const colors = TILE_COLORS[value] ?? { bg: '#3c3a32', text: '#f9f6f2' };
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
