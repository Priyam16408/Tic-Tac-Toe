export const PLAYERS = {
  X: 'X',
  O: 'O',
};

export const GAME_MODES = {
  PVP: 'pvp',
  PVC: 'pvc',
};

export const AI_DIFFICULTY = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
};

export const INITIAL_SCORES = {
  X: 0,
  O: 0,
  DRAW: 0,
};

export const STORAGE_KEYS = {
  SCORES: 'ttt_pro_scores_v1',
  HISTORY: 'ttt_pro_history_v1',
  THEME: 'ttt_pro_theme_v1',
  SOUND: 'ttt_pro_sound_v1',
  SETTINGS: 'ttt_pro_settings_v1',
};

export const MAX_HISTORY_ITEMS = 25;

/**
 * All 8 winning combinations on a 3x3 board along with
 * SVG overlay coordinates in a 300x300 viewBox.
 */
export const WINNING_LINES = [
  // Rows
  { indices: [0, 1, 2], coords: { x1: 26, y1: 47, x2: 274, y2: 47 } },
  { indices: [3, 4, 5], coords: { x1: 26, y1: 150, x2: 274, y2: 150 } },
  { indices: [6, 7, 8], coords: { x1: 26, y1: 253, x2: 274, y2: 253 } },
  // Columns
  { indices: [0, 3, 6], coords: { x1: 47, y1: 26, x2: 47, y2: 274 } },
  { indices: [1, 4, 7], coords: { x1: 150, y1: 26, x2: 150, y2: 274 } },
  { indices: [2, 5, 8], coords: { x1: 253, y1: 26, x2: 253, y2: 274 } },
  // Diagonals
  { indices: [0, 4, 8], coords: { x1: 30, y1: 30, x2: 270, y2: 270 } },
  { indices: [2, 4, 6], coords: { x1: 270, y1: 30, x2: 30, y2: 270 } },
];
