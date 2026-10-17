import { colors } from './colors';

type TileColors = { bg: string; text: string };

export const TILE_COLORS: Record<number, TileColors> = {
  2:    { bg: '#eee4da', text: colors.textDark },
  4:    { bg: '#ede0c8', text: colors.textDark },
  8:    { bg: '#f2b179', text: colors.textLight },
  16:   { bg: '#f59563', text: colors.textLight },
  32:   { bg: '#f67c5f', text: colors.textLight },
  64:   { bg: '#f65e3b', text: colors.textLight },
  128:  { bg: '#edcf72', text: colors.textLight },
  256:  { bg: '#edcc61', text: colors.textLight },
  512:  { bg: '#edc850', text: colors.textLight },
  1024: { bg: '#edc53f', text: colors.textLight },
  2048: { bg: '#edc22e', text: colors.textLight },
};

export const DEFAULT_TILE_COLORS: TileColors = { bg: '#3c3a32', text: colors.textLight };
