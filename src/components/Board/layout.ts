export const GAP = 8;

export function cellLeft(col: number, tileSize: number) {
  return GAP + col * (tileSize + GAP);
}

export function cellTop(row: number, tileSize: number) {
  return GAP + row * (tileSize + GAP);
}
