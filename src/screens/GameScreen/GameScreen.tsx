import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Board } from '../../components/Board';
import { DPad } from '../../components/DPad';
import { GameOverModal } from '../../components/GameOverModal';
import { ScoreBox } from '../../components/ScoreBox';
import { useGame } from '../../game';
import { colors } from '../../theme';
import { useArrowKeys } from '../../hooks';

export function GameScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const boardSize = Math.min(width - 32, 500);
  const dpadBtnSize = Math.min(Math.floor(boardSize / 5), 72);
  const { tiles, dying, score, best, status, handleMove, restart } = useGame();

  useArrowKeys(handleMove);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
      <View style={styles.header}>
        <Text style={styles.title}>2048</Text>
        <View style={styles.scores}>
          <ScoreBox label="SCORE" value={score} />
          <ScoreBox label="BEST" value={best} />
        </View>
      </View>

      <View style={styles.newGameRow}>
        <Text style={styles.subtitle}>Свайпай або використовуй кнопки!</Text>
        <TouchableOpacity style={styles.newGameBtn} onPress={restart}>
          <Text style={styles.newGameText}>Нова гра</Text>
        </TouchableOpacity>
      </View>

      <Board tiles={tiles} dying={dying} size={boardSize} onSwipe={handleMove} />

      <DPad onPress={handleMove} btnSize={dpadBtnSize} />

      <GameOverModal status={status} score={score} onRestart={restart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  title: {
    fontSize: 52,
    fontWeight: '900',
    color: colors.textDark,
  },
  scores: {
    flexDirection: 'row',
    gap: 8,
  },
  newGameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
  },
  subtitle: {
    color: colors.textDark,
    fontSize: 13,
  },
  newGameBtn: {
    backgroundColor: colors.button,
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  newGameText: {
    color: colors.textLight,
    fontWeight: '700',
    fontSize: 14,
  },
});
