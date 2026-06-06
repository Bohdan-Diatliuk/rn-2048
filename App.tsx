import React, { useEffect } from 'react';
import {
  Modal,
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
import { useGame } from './src/hooks/useGame';

function ScoreBox({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.scoreBox}>
      <Text style={styles.scoreLabel}>{label}</Text>
      <Text style={styles.scoreValue}>{value}</Text>
    </View>
  );
}

type Direction = 'left' | 'right' | 'up' | 'down';

const CHEVRON_ROTATE: Record<Direction, string> = {
  up: '-45deg',
  right: '45deg',
  down: '135deg',
  left: '-135deg',
};

function ChevronIcon({ direction, size, color }: { direction: Direction; size: number; color: string }) {
  const s = size * 0.38;
  const t = Math.max(2, Math.round(size * 0.1));
  return (
    <View style={{
      width: s,
      height: s,
      borderTopWidth: t,
      borderRightWidth: t,
      borderColor: color,
      transform: [{ rotate: CHEVRON_ROTATE[direction] }],
    }} />
  );
}

function DPad({ onPress, btnSize }: { onPress: (dir: Direction) => void; btnSize: number }) {
  const btnStyle = { width: btnSize, height: btnSize, borderRadius: btnSize * 0.4 };
  return (
    <View style={styles.dpad}>
      <TouchableOpacity style={[styles.dpadBtn, btnStyle]} onPress={() => onPress('up')}>
        <ChevronIcon direction="up" size={btnSize} color="#f9f6f2" />
      </TouchableOpacity>
      <View style={styles.dpadMiddle}>
        <TouchableOpacity style={[styles.dpadBtn, btnStyle]} onPress={() => onPress('left')}>
          <ChevronIcon direction="left" size={btnSize} color="#f9f6f2" />
        </TouchableOpacity>
        <View style={{ width: btnSize, height: btnSize }} />
        <TouchableOpacity style={[styles.dpadBtn, btnStyle]} onPress={() => onPress('right')}>
          <ChevronIcon direction="right" size={btnSize} color="#f9f6f2" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={[styles.dpadBtn, btnStyle]} onPress={() => onPress('down')}>
        <ChevronIcon direction="down" size={btnSize} color="#f9f6f2" />
      </TouchableOpacity>
    </View>
  );
}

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

      <Modal visible={status !== 'playing'} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>
              {status === 'won' ? 'Ти виграв!' : 'Гра закінчена!'}
            </Text>
            <Text style={styles.dialogScore}>Рахунок: {score}</Text>
            <TouchableOpacity style={styles.dialogBtn} onPress={restart}>
              <Text style={styles.dialogBtnText}>Грати знову</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  scoreBox: {
    backgroundColor: '#bbada0',
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignItems: 'center',
    minWidth: 70,
  },
  scoreLabel: {
    color: '#eee4da',
    fontSize: 11,
    fontWeight: '700',
  },
  scoreValue: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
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
  dpad: {
    marginTop: 24,
    alignItems: 'center',
    gap: 4,
  },
  dpadMiddle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dpadBtn: {
    backgroundColor: '#bbada0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(250,248,239,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialog: {
    backgroundColor: '#bbada0',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    gap: 12,
  },
  dialogTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#f9f6f2',
  },
  dialogScore: {
    fontSize: 18,
    color: '#f9f6f2',
    fontWeight: '600',
  },
  dialogBtn: {
    marginTop: 8,
    backgroundColor: '#8f7a66',
    borderRadius: 8,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  dialogBtnText: {
    color: '#f9f6f2',
    fontWeight: '700',
    fontSize: 16,
  },
});
