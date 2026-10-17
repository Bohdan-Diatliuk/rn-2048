import React, { useEffect } from 'react';
import {
  NativeEventEmitter,
  NativeModules,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Board } from './src/components/Board';
import { DPad } from './src/components/DPad';
import { GameOverModal } from './src/components/GameOverModal';
import { ScoreBox } from './src/components/ScoreBox';
import { useGame } from './src/game';

function GameScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const boardSize = Math.min(width - 32, 500);
  const dpadBtnSize = Math.min(Math.floor(boardSize / 5), 72);
  const { tiles, dying, score, best, status, handleMove, restart } = useGame();

  useEffect(() => {
    const emitter = new NativeEventEmitter(NativeModules.ArrowKeyModule);
    const sub = emitter.addListener('arrowKey', ({ direction }) => {
      handleMove(direction);
    });
    return () => sub.remove();
  }, [handleMove]);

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

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#faf8ef" />
      <GameScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf8ef',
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
    color: '#776e65',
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
    color: '#776e65',
    fontSize: 13,
  },
  newGameBtn: {
    backgroundColor: '#8f7a66',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  newGameText: {
    color: '#f9f6f2',
    fontWeight: '700',
    fontSize: 14,
  },
});
