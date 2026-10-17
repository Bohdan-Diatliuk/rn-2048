import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import type { Direction } from '../../game';
import { colors } from '../../theme';
import { ChevronIcon } from './ChevronIcon';

interface Props {
  onPress: (dir: Direction) => void;
  btnSize: number;
}

export function DPad({ onPress, btnSize }: Props) {
  const btnStyle = { width: btnSize, height: btnSize, borderRadius: btnSize * 0.4 };

  const renderButton = (direction: Direction) => (
    <TouchableOpacity style={[styles.btn, btnStyle]} onPress={() => onPress(direction)}>
      <ChevronIcon direction={direction} size={btnSize} color={colors.textLight} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.dpad}>
      {renderButton('up')}
      <View style={styles.middle}>
        {renderButton('left')}
        <View style={{ width: btnSize, height: btnSize }} />
        {renderButton('right')}
      </View>
      {renderButton('down')}
    </View>
  );
}

const styles = StyleSheet.create({
  dpad: {
    marginTop: 24,
    alignItems: 'center',
    gap: 4,
  },
  middle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  btn: {
    backgroundColor: colors.board,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
