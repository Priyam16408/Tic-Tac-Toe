import { AnimatePresence, motion } from 'framer-motion';
import { GAME_MODES, PLAYERS } from '../constants/gameConfig';

export function ScoreBoard({ scores, currentPlayer, gameResult, mode }) {
  const xLabel = mode === GAME_MODES.PVC ? 'You (X)' : 'Player X';
  const oLabel = mode === GAME_MODES.PVC ? 'AI (O)' : 'Player O';

  const cards = [
    {
      key: PLAYERS.X,
      label: xLabel,
      value: scores.X,
      isActive: !gameResult && currentPlayer === PLAYERS.X,
      isWinner: gameResult?.winner === PLAYERS.X,
      accentClass:
        'border-cyan-400/60 bg-cyan-50/80 dark:border-cyan-400/50 dark:bg-cyan-950/30 shadow-cyan-500/10',
      textClass: 'text-cyan-600 dark:text-cyan-400',
      dotClass: 'bg-cyan-500',
    },
    {
      key: 'DRAW',
      label: 'Draws',
      value: scores.DRAW,
      isActive: false,
      isWinner: gameResult?.winner === 'DRAW',
      accentClass:
        'border-amber-400/60 bg-amber-50/80 dark:border-amber-400/40 dark:bg-amber-950/25 shadow-amber-500/10',
      textClass: 'text-amber-600 dark:text-amber-400',
      dotClass: 'bg-amber-500',
    },
    {
      key: PLAYERS.O,
      label: oLabel,
      value: scores.O,
      isActive: !gameResult && currentPlayer === PLAYERS.O,
      isWinner: gameResult?.winner === PLAYERS.O,
      accentClass:
        'border-rose-400/60 bg-rose-50/80 dark:border-rose-400/50 dark:bg-rose-950/30 shadow-rose-500/10',
      textClass: 'text-rose-600 dark:text-rose-400',
      dotClass: 'bg-rose-500',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2.5 w-full">
      {cards.map((card) => {
        const highlighted = card.isActive || card.isWinner;
        return (
          <motion.div
            key={card.key}
            animate={{ scale: card.isWinner ? 1.03 : 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 24 }}
            className={`relative flex flex-col items-center justify-center rounded-2xl border px-3 py-2.5 shadow-sm transition-all ${
              highlighted
                ? `${card.accentClass} shadow-md`
                : 'border-slate-200/80 bg-white/75 dark:border-slate-700/70 dark:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center gap-1.5">
              {card.isActive && (
                <span className={`h-2 w-2 rounded-full animate-pulse ${card.dotClass}`} />
              )}
              <span className={`text-xs font-semibold uppercase tracking-wide ${card.textClass}`}>
                {card.label}
              </span>
            </div>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={card.value}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 8, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="mt-0.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-white"
              >
                {card.value}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
