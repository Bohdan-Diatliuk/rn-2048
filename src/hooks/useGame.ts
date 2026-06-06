import { useCallback, useState } from 'react';
import {
  Tile,
  canMoveTiles,
  hasWonTiles,
  initTiles,
  moveTiles,
} from '../utils/gameLogic';

type Status = 'playing' | 'won' | 'lost';
type GameState = { tiles: Tile[]; dying: Tile[] };

export function useGame() {
  const [{ tiles, dying }, setGame] = useState<GameState>(() => ({
    tiles: initTiles(),
    dying: [],
  }));
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState<Status>('playing');

  const handleMove = useCallback(
    (direction: 'left' | 'right' | 'up' | 'down') => {
      if (status === 'lost') return;

      setGame(prev => {
        const { tiles: next, dying: newDying, score: gained, moved } = moveTiles(prev.tiles, direction);
        if (!moved) return prev;

        setScore(s => {
          const newScore = s + gained;
          setBest(b => Math.max(b, newScore));
          return newScore;
        });

        if (hasWonTiles(next) && status === 'playing') {
          setStatus('won');
        } else if (!canMoveTiles(next)) {
          setStatus('lost');
        }

        return { tiles: next, dying: newDying };
      });
    },
    [status],
  );

  const restart = useCallback(() => {
    setGame({ tiles: initTiles(), dying: [] });
    setScore(0);
    setStatus('playing');
  }, []);

  return { tiles, dying, score, best, status, handleMove, restart };
}
