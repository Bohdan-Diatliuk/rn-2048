import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme';

interface Props {
  label: string;
  value: number;
}

export function ScoreBox({ label, value }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.board,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignItems: 'center',
    minWidth: 70,
  },
  label: {
    color: colors.scoreLabel,
    fontSize: 11,
    fontWeight: '700',
  },
  value: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '800',
  },
});
