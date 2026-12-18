import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AI_DIFFICULTY,
  GAME_MODES,
  INITIAL_SCORES,
  MAX_HISTORY_ITEMS,
  PLAYERS,
  STORAGE_KEYS,
} from '../constants/gameConfig';
import { evaluateBoard, getAIMove } from '../utils/gameLogic';
import { soundEngine } from '../utils/soundEffects';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const EMPTY_BOARD = Array(9).fill(null);

export function useGameState() {
  const [settings, setSettings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SETTINGS, {
      mode: GAME_MODES.PVC,
      difficulty: AI_DIFFICULTY.HARD,
    })
  );

  const [board, setBoard] = useState(EMPTY_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.X);
  const [moveHistory, setMoveHistory] = useState([]);
  const [gameResult, setGameResult] = useState(null);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [scores, setScores] = useState(() => loadFromStorage(STORAGE_KEYS.SCORES, INITIAL_SCORES));
  const [matchHistory, setMatchHistory] = useState(() =>
    loadFromStorage(STORAGE_KEYS.HISTORY, [])
  );
  const [soundEnabled, setSoundEnabled] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SOUND, true)
  );

  // Ref keeps latest elapsedSeconds available inside callbacks without re-creating them every second
  const elapsedRef = useRef(elapsedSeconds);
  elapsedRef.current = elapsedSeconds;

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SCORES, scores);
  }, [scores]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.HISTORY, matchHistory);
  }, [matchHistory]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SOUND, soundEnabled);
  }, [soundEnabled]);

  // Game timer: runs once the first move is placed and stops when the round concludes
  useEffect(() => {
    if (gameResult || moveHistory.length === 0) return undefined;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [gameResult, moveHistory.length]);

  const recordOutcome = useCallback(
    (result, totalMoves) => {
      setScores((prev) => ({
        ...prev,
        [result.winner]: (prev[result.winner] ?? 0) + 1,
      }));

      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        winner: result.winner,
        mode: settings.mode,
        difficulty: settings.mode === GAME_MODES.PVC ? settings.difficulty : null,
        duration: elapsedRef.current,
        moves: totalMoves,
        timestamp: new Date().toISOString(),
      };

      setMatchHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY_ITEMS));

      if (soundEnabled) {
        if (result.winner === 'DRAW') {
          soundEngine.playDraw();
        } else {
          soundEngine.playWin();
        }
      }
    },
    [settings.difficulty, settings.mode, soundEnabled]
  );

  const commitMove = useCallback(
    (index, player, currentBoard, currentMoves) => {
      if (currentBoard[index] !== null) return;

      const nextBoard = [...currentBoard];
      nextBoard[index] = player;

      const nextMoves = [...currentMoves, { index, player }];
      setBoard(nextBoard);
      setMoveHistory(nextMoves);

      const result = evaluateBoard(nextBoard);
      if (result) {
        setGameResult(result);
        recordOutcome(result, nextMoves.length);
      } else {
        if (soundEnabled) {
          soundEngine.playMove(player);
        }
        setCurrentPlayer(player === PLAYERS.X ? PLAYERS.O : PLAYERS.X);
      }
    },
    [recordOutcome, soundEnabled]
  );

  const makeMove = useCallback(
    (index) => {
      if (gameResult || isAiThinking || board[index] !== null) return;
      if (settings.mode === GAME_MODES.PVC && currentPlayer === PLAYERS.O) return;

      commitMove(index, currentPlayer, board, moveHistory);
    },
    [board, commitMove, currentPlayer, gameResult, isAiThinking, moveHistory, settings.mode]
  );

  // Trigger AI move automatically when it's O's turn in PvC mode
  useEffect(() => {
    if (settings.mode !== GAME_MODES.PVC || currentPlayer !== PLAYERS.O || gameResult) {
      setIsAiThinking(false);
      return undefined;
    }

    setIsAiThinking(true);
    const delayMs = 380;
    const timeoutId = window.setTimeout(() => {
      const aiIndex = getAIMove(board, settings.difficulty, PLAYERS.O);
      setIsAiThinking(false);
      if (aiIndex !== -1) {
        commitMove(aiIndex, PLAYERS.O, board, moveHistory);
      }
    }, delayMs);

    return () => window.clearTimeout(timeoutId);
  }, [board, commitMove, currentPlayer, gameResult, moveHistory, settings.difficulty, settings.mode]);

  const restartRound = useCallback(() => {
    if (soundEnabled) soundEngine.playClick();
    setBoard(EMPTY_BOARD);
    setCurrentPlayer(PLAYERS.X);
    setMoveHistory([]);
    setGameResult(null);
    setIsAiThinking(false);
    setElapsedSeconds(0);
  }, [soundEnabled]);

  const newGame = useCallback(() => {
    if (soundEnabled) soundEngine.playClick();
    setBoard(EMPTY_BOARD);
    setCurrentPlayer(PLAYERS.X);
    setMoveHistory([]);
    setGameResult(null);
    setIsAiThinking(false);
    setElapsedSeconds(0);
    setScores(INITIAL_SCORES);
  }, [soundEnabled]);

  const undoMove = useCallback(() => {
    if (gameResult || isAiThinking || moveHistory.length === 0) return;

    const stepsToUndo =
      settings.mode === GAME_MODES.PVC ? Math.min(2, moveHistory.length) : 1;

    const nextMoves = moveHistory.slice(0, moveHistory.length - stepsToUndo);
    const nextBoard = [...EMPTY_BOARD];
    for (const move of nextMoves) {
      nextBoard[move.index] = move.player;
    }

    const nextPlayer =
      nextMoves.length % 2 === 0 ? PLAYERS.X : PLAYERS.O;

    if (soundEnabled) soundEngine.playClick();
    setBoard(nextBoard);
    setMoveHistory(nextMoves);
    setCurrentPlayer(nextPlayer);
  }, [gameResult, isAiThinking, moveHistory, settings.mode, soundEnabled]);

  const changeMode = useCallback(
    (nextMode) => {
      if (nextMode === settings.mode) return;
      if (soundEnabled) soundEngine.playClick();
      setSettings((prev) => ({ ...prev, mode: nextMode }));
      setBoard(EMPTY_BOARD);
      setCurrentPlayer(PLAYERS.X);
      setMoveHistory([]);
      setGameResult(null);
      setIsAiThinking(false);
      setElapsedSeconds(0);
    },
    [settings.mode, soundEnabled]
  );

  const changeDifficulty = useCallback(
    (nextDifficulty) => {
      if (nextDifficulty === settings.difficulty) return;
      if (soundEnabled) soundEngine.playClick();
      setSettings((prev) => ({ ...prev, difficulty: nextDifficulty }));
      setBoard(EMPTY_BOARD);
      setCurrentPlayer(PLAYERS.X);
      setMoveHistory([]);
      setGameResult(null);
      setIsAiThinking(false);
      setElapsedSeconds(0);
    },
    [settings.difficulty, soundEnabled]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) soundEngine.playClick();
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    if (soundEnabled) soundEngine.playClick();
    setMatchHistory([]);
  }, [soundEnabled]);

  const canUndo = !gameResult && !isAiThinking && moveHistory.length > 0;
  const lastMoveIndex = moveHistory.length > 0 ? moveHistory[moveHistory.length - 1].index : null;

  return {
    board,
    currentPlayer,
    mode: settings.mode,
    difficulty: settings.difficulty,
    scores,
    matchHistory,
    gameResult,
    isAiThinking,
    elapsedSeconds,
    soundEnabled,
    canUndo,
    moveCount: moveHistory.length,
    lastMoveIndex,
    makeMove,
    undoMove,
    restartRound,
    newGame,
    changeMode,
    changeDifficulty,
    toggleSound,
    clearHistory,
  };
}
