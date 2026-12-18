import { motion } from 'framer-motion';
import { PlusCircle, RotateCcw, Undo2 } from 'lucide-react';

export function ActionButtons({ canUndo, onUndo, onRestart, onNewGame }) {
  return (
    <div className="grid grid-cols-3 gap-2.5 w-full">
      <motion.button
        type="button"
        whileHover={canUndo ? { scale: 1.02 } : undefined}
        whileTap={canUndo ? { scale: 0.97 } : undefined}
        disabled={!canUndo}
        onClick={onUndo}
        className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/85 px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700/80"
      >
        <Undo2 className="h-4 w-4" />
        <span>Undo</span>
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={onRestart}
        className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/85 px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700/80"
      >
        <RotateCcw className="h-4 w-4" />
        <span>Restart</span>
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNewGame}
        className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-3 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-opacity hover:opacity-95"
      >
        <PlusCircle className="h-4 w-4" />
        <span>New Game</span>
      </motion.button>
    </div>
  );
}
