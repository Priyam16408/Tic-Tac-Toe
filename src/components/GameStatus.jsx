import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Handshake, Loader2, Trophy } from 'lucide-react';
import { GAME_MODES, PLAYERS } from '../constants/gameConfig';
import { formatDuration } from '../utils/gameLogic';

export function GameStatus({
  currentPlayer,
  gameResult,
  isAiThinking,
  elapsedSeconds,
  moveCount,
  mode,
}) {
  let statusText = '';
  let statusColor = 'text-slate-700 dark:text-slate-200';
  let Icon = null;

  if (gameResult) {
    if (gameResult.winner === 'DRAW') {
      statusText = "It's a Draw!";
      statusColor = 'text-amber-600 dark:text-amber-400';
      Icon = Handshake;
    } else if (mode === GAME_MODES.PVC) {
      statusText = gameResult.winner === PLAYERS.X ? 'You Win!' : 'Computer Wins!';
      statusColor =
        gameResult.winner === PLAYERS.X
          ? 'text-cyan-600 dark:text-cyan-400'
          : 'text-rose-600 dark:text-rose-400';
      Icon = Trophy;
    } else {
      statusText = `Player ${gameResult.winner} Wins!`;
      statusColor =
        gameResult.winner === PLAYERS.X
          ? 'text-cyan-600 dark:text-cyan-400'
          : 'text-rose-600 dark:text-rose-400';
      Icon = Trophy;
    }
  } else if (isAiThinking) {
    statusText = 'AI is thinking...';
    statusColor = 'text-rose-600 dark:text-rose-400';
    Icon = Loader2;
  } else if (mode === GAME_MODES.PVC) {
    statusText = currentPlayer === PLAYERS.X ? 'Your Turn (X)' : "Computer's Turn (O)";
    statusColor =
      currentPlayer === PLAYERS.X
        ? 'text-cyan-600 dark:text-cyan-400'
        : 'text-rose-600 dark:text-rose-400';
  } else {
    statusText = `Player ${currentPlayer}'s Turn`;
    statusColor =
      currentPlayer === PLAYERS.X
        ? 'text-cyan-600 dark:text-cyan-400'
        : 'text-rose-600 dark:text-rose-400';
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur dark:border-slate-700/70 dark:bg-slate-800/70">
      <AnimatePresence mode="wait">
        <motion.div
          key={statusText}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 6 }}
          transition={{ duration: 0.16 }}
          className={`flex items-center gap-2 text-sm font-bold sm:text-base ${statusColor}`}
        >
          {Icon && (
            <Icon className={`h-4 w-4 ${isAiThinking ? 'animate-spin' : ''}`} />
          )}
          <span>{statusText}</span>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span className="hidden sm:inline">Moves: {moveCount}/9</span>
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
          <Clock className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400" />
          <span>{formatDuration(elapsedSeconds)}</span>
        </div>
      </div>
    </div>
  );
}
