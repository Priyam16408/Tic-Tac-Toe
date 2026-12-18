import { AI_DIFFICULTY, PLAYERS, WINNING_LINES } from '../constants/gameConfig';

/**
 * Returns all empty cell indices on the board.
 * @param {Array<string|null>} board
 * @returns {number[]}
 */
export function getAvailableMoves(board) {
  const moves = [];
  for (let i = 0; i < board.length; i += 1) {
    if (board[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

/**
 * Evaluates the board for a winner or draw.
 * @param {Array<string|null>} board
 * @returns {{ winner: string, line: number[]|null, lineIndex: number|null } | null}
 */
export function evaluateBoard(board) {
  for (let i = 0; i < WINNING_LINES.length; i += 1) {
    const { indices } = WINNING_LINES[i];
    const [a, b, c] = indices;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        line: indices,
        lineIndex: i,
      };
    }
  }

  if (board.every((cell) => cell !== null)) {
    return {
      winner: 'DRAW',
      line: null,
      lineIndex: null,
    };
  }

  return null;
}

/**
 * Minimax algorithm with Alpha-Beta pruning and depth preference.
 * Ensures the AI wins as quickly as possible and delays losses as long as possible.
 */
function minimax(board, depth, isMaximizing, aiPlayer, humanPlayer, alpha, beta) {
  const result = evaluateBoard(board);
  if (result) {
    if (result.winner === aiPlayer) return 10 - depth;
    if (result.winner === humanPlayer) return depth - 10;
    return 0;
  }

  const availableMoves = getAvailableMoves(board);

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const move of availableMoves) {
      board[move] = aiPlayer;
      const score = minimax(board, depth + 1, false, aiPlayer, humanPlayer, alpha, beta);
      board[move] = null;
      if (score > bestScore) bestScore = score;
      if (score > alpha) alpha = score;
      if (beta <= alpha) break;
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (const move of availableMoves) {
    board[move] = humanPlayer;
    const score = minimax(board, depth + 1, true, aiPlayer, humanPlayer, alpha, beta);
    board[move] = null;
    if (score < bestScore) bestScore = score;
    if (score < beta) beta = score;
    if (beta <= alpha) break;
  }
  return bestScore;
}

/**
 * Computes the optimal move for the AI using Minimax.
 * Ties among equally optimal moves are broken randomly for natural variety.
 */
export function getBestMinimaxMove(board, aiPlayer = PLAYERS.O) {
  const humanPlayer = aiPlayer === PLAYERS.X ? PLAYERS.O : PLAYERS.X;
  const availableMoves = getAvailableMoves(board);
  if (availableMoves.length === 0) return -1;

  // Fast-path first move on an empty board to center or corners (all optimal, saves full tree)
  if (availableMoves.length === 9) {
    const openings = [0, 2, 4, 6, 8];
    return openings[Math.floor(Math.random() * openings.length)];
  }

  const workingBoard = [...board];
  let bestScore = -Infinity;
  let bestMoves = [];

  for (const move of availableMoves) {
    workingBoard[move] = aiPlayer;
    const score = minimax(workingBoard, 0, false, aiPlayer, humanPlayer, -Infinity, Infinity);
    workingBoard[move] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

/**
 * Finds an immediate winning move for the specified player, if one exists.
 */
function findImmediateWinningMove(board, player) {
  const available = getAvailableMoves(board);
  const workingBoard = [...board];

  for (const move of available) {
    workingBoard[move] = player;
    const result = evaluateBoard(workingBoard);
    workingBoard[move] = null;
    if (result && result.winner === player) {
      return move;
    }
  }

  return null;
}

/**
 * Selects an AI move based on the configured difficulty level.
 * - Easy: Pure random available cell
 * - Medium: Takes immediate wins & blocks immediate threats, otherwise strategic/random mix
 * - Hard: Unbeatable Minimax algorithm
 */
export function getAIMove(board, difficulty = AI_DIFFICULTY.HARD, aiPlayer = PLAYERS.O) {
  const available = getAvailableMoves(board);
  if (available.length === 0) return -1;

  const humanPlayer = aiPlayer === PLAYERS.X ? PLAYERS.O : PLAYERS.X;

  if (difficulty === AI_DIFFICULTY.EASY) {
    return available[Math.floor(Math.random() * available.length)];
  }

  if (difficulty === AI_DIFFICULTY.MEDIUM) {
    // 1. Always take an immediate winning move
    const winningMove = findImmediateWinningMove(board, aiPlayer);
    if (winningMove !== null) return winningMove;

    // 2. Block opponent's immediate winning threat 85% of the time
    const blockingMove = findImmediateWinningMove(board, humanPlayer);
    if (blockingMove !== null && Math.random() < 0.85) {
      return blockingMove;
    }

    // 3. 50% optimal minimax, 50% random so skilled players can create forks
    if (Math.random() < 0.5) {
      return getBestMinimaxMove(board, aiPlayer);
    }
    return available[Math.floor(Math.random() * available.length)];
  }

  return getBestMinimaxMove(board, aiPlayer);
}

/**
 * Formats seconds into MM:SS display string.
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatDuration(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
