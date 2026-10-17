export type Tile = {
  id: number;
  value: number;
  row: number;
  col: number;
};

export type Direction = 'left' | 'right' | 'up' | 'down';

export type GameStatus = 'playing' | 'won' | 'lost';
