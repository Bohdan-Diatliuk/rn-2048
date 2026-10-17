import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { GameStatus } from '../../game';
import { colors } from '../../theme';

interface Props {
  status: GameStatus;
  score: number;
  onRestart: () => void;
}

export function GameOverModal({ status, score, onRestart }: Props) {
  return (
    <Modal visible={status !== 'playing'} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <Text style={styles.title}>
            {status === 'won' ? 'Ти виграв!' : 'Гра закінчена!'}
          </Text>
          <Text style={styles.score}>Рахунок: {score}</Text>
          <TouchableOpacity style={styles.btn} onPress={onRestart}>
            <Text style={styles.btnText}>Грати знову</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialog: {
    backgroundColor: colors.board,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textLight,
  },
  score: {
    fontSize: 18,
    color: colors.textLight,
    fontWeight: '600',
  },
  btn: {
    marginTop: 8,
    backgroundColor: colors.button,
    borderRadius: 8,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  btnText: {
    color: colors.textLight,
    fontWeight: '700',
    fontSize: 16,
  },
});
