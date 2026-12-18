import { describe, expect, it } from 'vitest';
import { AI_DIFFICULTY, PLAYERS } from '../constants/gameConfig';
import {
  evaluateBoard,
  formatDuration,
  getAIMove,
  getBestMinimaxMove,
} from './gameLogic';

describe('evaluateBoard', () => {
  it('detects row, column, and diagonal wins', () => {
    const rowWin = evaluateBoard(['X', 'X', 'X', null, 'O', 'O', null, null, null]);
    expect(rowWin).toEqual({ winner: 'X', line: [0, 1, 2], lineIndex: 0 });

    const diagWin = evaluateBoard(['O', 'X', null, 'X', 'O', null, null, null, 'O']);
    expect(diagWin).toEqual({ winner: 'O', line: [0, 4, 8], lineIndex: 6 });
  });

  it('detects a draw when board is full without a winner', () => {
    const drawBoard = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];
    expect(evaluateBoard(drawBoard)).toEqual({
      winner: 'DRAW',
      line: null,
      lineIndex: null,
    });
  });

  it('returns null for ongoing games', () => {
    expect(evaluateBoard(['X', null, 'O', null, null, null, null, null, null])).toBeNull();
  });
});

describe('Minimax unbeatable AI', () => {
  it('takes an immediate winning move', () => {
    const board = ['O', 'O', null, 'X', 'X', null, null, null, null];
    expect(getBestMinimaxMove(board, PLAYERS.O)).toBe(2);
  });

  it('blocks an opponent winning threat', () => {
    const board = ['X', 'X', null, null, 'O', null, null, null, null];
    expect(getBestMinimaxMove(board, PLAYERS.O)).toBe(2);
  });

  it('never loses against every possible human move sequence when playing O', () => {
    function canHumanWin(board, isHumanTurn) {
      const result = evaluateBoard(board);
      if (result) {
        return result.winner === PLAYERS.X;
      }

      if (isHumanTurn) {
        for (let i = 0; i < 9; i += 1) {
          if (board[i] === null) {
            const next = [...board];
            next[i] = PLAYERS.X;
            if (canHumanWin(next, false)) return true;
          }
        }
        return false;
      }

      const aiMove = getBestMinimaxMove(board, PLAYERS.O);
      const next = [...board];
      next[aiMove] = PLAYERS.O;
      return canHumanWin(next, true);
    }

    expect(canHumanWin(Array(9).fill(null), true)).toBe(false);
  });

  it('returns valid available moves for easy and medium difficulties', () => {
    const board = ['X', null, 'O', null, 'X', null, null, null, null];
    const easyMove = getAIMove(board, AI_DIFFICULTY.EASY, PLAYERS.O);
    const mediumMove = getAIMove(board, AI_DIFFICULTY.MEDIUM, PLAYERS.O);

    expect(board[easyMove]).toBeNull();
    expect(board[mediumMove]).toBeNull();
  });
});

describe('formatDuration', () => {
  it('formats seconds as MM:SS', () => {
    expect(formatDuration(0)).toBe('00:00');
    expect(formatDuration(65)).toBe('01:05');
    expect(formatDuration(600)).toBe('10:00');
  });
});
