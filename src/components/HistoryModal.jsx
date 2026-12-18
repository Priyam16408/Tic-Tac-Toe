import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Handshake, History, Trash2, Trophy, X } from 'lucide-react';
import { GAME_MODES } from '../constants/gameConfig';
import { formatDuration } from '../utils/gameLogic';

export function HistoryModal({ isOpen, onClose, matchHistory, onClearHistory }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <History className="h-5 w-5 text-indigo-500 dark:text-cyan-400" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Match History
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {matchHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearHistory}
                    className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close history"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {matchHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <History className="mb-3 h-10 w-10 text-slate-300 dark:text-slate-700" />
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    No matches recorded yet
                  </p>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                    Completed games will appear here automatically.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {matchHistory.map((item) => {
                    const isDraw = item.winner === 'DRAW';
                    const isX = item.winner === 'X';
                    const badgeColor = isDraw
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      : isX
                        ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400'
                        : 'bg-rose-500/15 text-rose-600 dark:text-rose-400';

                    const winnerLabel = isDraw
                      ? 'Draw'
                      : item.mode === GAME_MODES.PVC
                        ? isX
                          ? 'You Won (X)'
                          : 'AI Won (O)'
                        : `Player ${item.winner} Won`;

                    const modeLabel =
                      item.mode === GAME_MODES.PVC
                        ? `vs AI (${item.difficulty})`
                        : '2 Players';

                    const timeStr = new Date(item.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    });

                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${badgeColor}`}>
                            {isDraw ? (
                              <Handshake className="h-4 w-4" />
                            ) : (
                              <Trophy className="h-4 w-4" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                              {winnerLabel}
                            </p>
                            <p className="text-xs capitalize text-slate-500 dark:text-slate-400">
                              {modeLabel} &bull; {item.moves} moves
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center justify-end gap-1 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                            <Clock className="h-3 w-3 text-slate-400" />
                            {formatDuration(item.duration)}
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                            {timeStr}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
