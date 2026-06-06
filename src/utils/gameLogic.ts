export const BOARD_SIZE = 4;

export type Tile = {
  id: number;
  value: number;
  row: number;
  col: number;
};

let _nextId = 1;
function newId(): number { return _nextId++; }

function makeGrid(): (Tile | null)[][] {
  return Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
}

function spawnTile(grid: (Tile | null)[][]): Tile | null {
  const empty: [number, number][] = [];
  for (let r = 0; r < BOARD_SIZE; r++)
    for (let c = 0; c < BOARD_SIZE; c++)
      if (!grid[r][c]) empty.push([r, c]);
  if (!empty.length) return null;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const tile: Tile = { id: newId(), value: Math.random() < 0.9 ? 2 : 4, row: r, col: c };
  grid[r][c] = tile;
  return tile;
}

export function initTiles(): Tile[] {
  const grid = makeGrid();
  const result: Tile[] = [];
  const t1 = spawnTile(grid);
  if (t1) result.push(t1);
  const t2 = spawnTile(grid);
  if (t2) result.push(t2);
  return result;
}

type Direction = 'left' | 'right' | 'up' | 'down';

export function moveTiles(
  tiles: Tile[],
  direction: Direction,
): { tiles: Tile[]; dying: Tile[]; score: number; moved: boolean } {
  const grid = makeGrid();
  for (const t of tiles) grid[t.row][t.col] = { ...t };

  const out = makeGrid();
  const mergedAt: boolean[][] = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(false));
  const dying: Tile[] = [];
  let score = 0;
  let moved = false;

  const horizontal = direction === 'left' || direction === 'right';
  const forward = direction === 'left' || direction === 'up';
  const outer = [0, 1, 2, 3];
  const inner = forward ? [0, 1, 2, 3] : [3, 2, 1, 0];
  const step = forward ? 1 : -1;

  for (const p of outer) {
    let ins = forward ? 0 : BOARD_SIZE - 1;

    for (const s of inner) {
      const r = horizontal ? p : s;
      const c = horizontal ? s : p;
      const tile = grid[r][c];
      if (!tile) continue;

      const li = ins - step;
      const lr = horizontal ? p : li;
      const lc = horizontal ? li : p;
      const last = li >= 0 && li < BOARD_SIZE ? out[lr][lc] : null;

      if (last && !mergedAt[lr][lc] && last.value === tile.value) {
        out[lr][lc] = { id: last.id, value: last.value * 2, row: lr, col: lc };
        mergedAt[lr][lc] = true;
        score += last.value * 2;
        dying.push({ ...tile, row: lr, col: lc });
        moved = true;
      } else {
        const nr = horizontal ? p : ins;
        const nc = horizontal ? ins : p;
        out[nr][nc] = { ...tile, row: nr, col: nc };
        if (r !== nr || c !== nc) moved = true;
        ins += step;
      }
    }
  }

  if (!moved) return { tiles, dying: [], score: 0, moved: false };

  const next: Tile[] = [];
  for (let r = 0; r < BOARD_SIZE; r++)
    for (let c = 0; c < BOARD_SIZE; c++)
      if (out[r][c]) next.push(out[r][c]!);

  const ng = makeGrid();
  for (const t of next) ng[t.row][t.col] = t;
  const spawned = spawnTile(ng);
  if (spawned) next.push(spawned);

  return { tiles: next, dying, score, moved };
}

export function canMoveTiles(tiles: Tile[]): boolean {
  if (tiles.length < BOARD_SIZE * BOARD_SIZE) return true;
  const grid: number[][] = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(0));
  for (const t of tiles) grid[t.row][t.col] = t.value;
  for (let r = 0; r < BOARD_SIZE; r++)
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (c + 1 < BOARD_SIZE && grid[r][c] === grid[r][c + 1]) return true;
      if (r + 1 < BOARD_SIZE && grid[r][c] === grid[r + 1][c]) return true;
    }
  return false;
}

export function hasWonTiles(tiles: Tile[]): boolean {
  return tiles.some(t => t.value >= 2048);
}

export const TILE_COLORS: Record<number, { bg: string; text: string }> = {
  2:    { bg: '#eee4da', text: '#776e65' },
  4:    { bg: '#ede0c8', text: '#776e65' },
  8:    { bg: '#f2b179', text: '#f9f6f2' },
  16:   { bg: '#f59563', text: '#f9f6f2' },
  32:   { bg: '#f67c5f', text: '#f9f6f2' },
  64:   { bg: '#f65e3b', text: '#f9f6f2' },
  128:  { bg: '#edcf72', text: '#f9f6f2' },
  256:  { bg: '#edcc61', text: '#f9f6f2' },
  512:  { bg: '#edc850', text: '#f9f6f2' },
  1024: { bg: '#edc53f', text: '#f9f6f2' },
  2048: { bg: '#edc22e', text: '#f9f6f2' },
};
