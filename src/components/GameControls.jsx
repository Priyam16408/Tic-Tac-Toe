import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Brain, Cpu, Sparkles, Users } from 'lucide-react';
import { AI_DIFFICULTY, GAME_MODES } from '../constants/gameConfig';

const MODE_OPTIONS = [
  { value: GAME_MODES.PVC, label: 'vs Computer', icon: Bot },
  { value: GAME_MODES.PVP, label: '2 Players', icon: Users },
];

const DIFFICULTY_OPTIONS = [
  { value: AI_DIFFICULTY.EASY, label: 'Easy', icon: Sparkles },
  { value: AI_DIFFICULTY.MEDIUM, label: 'Medium', icon: Brain },
  { value: AI_DIFFICULTY.HARD, label: 'Unbeatable', icon: Cpu },
];

export function GameControls({ mode, difficulty, onChangeMode, onChangeDifficulty }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Game Mode Selector */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1.5 dark:border-slate-700/70 dark:bg-slate-800/70">
        {MODE_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isActive = mode === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChangeMode(option.value)}
              className={`relative flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeModePill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-sm dark:bg-slate-700"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon className="h-4 w-4" />
                {option.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* AI Difficulty Selector */}
      <AnimatePresence initial={false}>
        {mode === GAME_MODES.PVC && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-100/70 p-1.5 dark:border-slate-700/70 dark:bg-slate-800/60">
              {DIFFICULTY_OPTIONS.map((option) => {
                const Icon = option.icon;
                const isActive = difficulty === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onChangeDifficulty(option.value)}
                    className={`relative flex items-center justify-center gap-1.5 rounded-xl px-2 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'text-indigo-700 dark:text-cyan-300'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeDifficultyPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-white shadow-sm ring-1 ring-indigo-500/20 dark:bg-slate-700/90 dark:ring-cyan-400/25"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5" />
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
