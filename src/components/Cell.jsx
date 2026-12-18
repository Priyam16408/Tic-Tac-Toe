import { motion } from 'framer-motion';
import { PLAYERS } from '../constants/gameConfig';

function MarkIcon({ player, isPreview = false }) {
  if (player === PLAYERS.X) {
    return (
      <svg
        viewBox="0 0 100 100"
        className={`h-12 w-12 sm:h-14 sm:w-14 ${isPreview ? 'opacity-20' : ''}`}
      >
        <motion.line
          x1="24"
          y1="24"
          x2="76"
          y2="76"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          initial={isPreview ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: isPreview ? 0.25 : 1 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        />
        <motion.line
          x1="76"
          y1="24"
          x2="24"
          y2="76"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          initial={isPreview ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: isPreview ? 0.25 : 1 }}
          transition={{ duration: 0.22, delay: 0.08, ease: 'easeOut' }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className={`h-12 w-12 sm:h-14 sm:w-14 ${isPreview ? 'opacity-20' : ''}`}
    >
      <motion.circle
        cx="50"
        cy="50"
        r="27"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        initial={isPreview ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: isPreview ? 0.25 : 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function Cell({
  index,
  value,
  currentPlayer,
  isWinningCell,
  isLastMove,
  disabled,
  onClick,
}) {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;

  const markColor =
    value === PLAYERS.X
      ? 'text-cyan-500 dark:text-cyan-400'
      : value === PLAYERS.O
        ? 'text-rose-500 dark:text-rose-400'
        : currentPlayer === PLAYERS.X
          ? 'text-cyan-500 dark:text-cyan-400'
          : 'text-rose-500 dark:text-rose-400';

  const winHighlight = isWinningCell
    ? value === PLAYERS.X
      ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/20 dark:border-cyan-400/70 dark:bg-cyan-400/15'
      : 'border-rose-400 bg-rose-500/15 shadow-lg shadow-rose-500/20 dark:border-rose-400/70 dark:bg-rose-400/15'
    : 'border-slate-200/90 bg-white/90 hover:border-indigo-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-800/85 dark:hover:border-slate-600 dark:hover:bg-slate-800';

  return (
    <motion.button
      type="button"
      disabled={disabled || value !== null}
      onClick={() => onClick(index)}
      whileHover={!disabled && value === null ? { scale: 1.03 } : undefined}
      whileTap={!disabled && value === null ? { scale: 0.96 } : undefined}
      animate={isWinningCell ? { scale: [1, 1.04, 1] } : undefined}
      transition={{ duration: 0.35 }}
      aria-label={`Row ${row}, Column ${col}: ${value ?? 'Empty'}`}
      className={`group relative flex aspect-square w-full items-center justify-center rounded-2xl border-2 shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-default ${winHighlight} ${markColor}`}
    >
      {value && <MarkIcon player={value} />}

      {!value && !disabled && (
        <span className="pointer-events-none opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          <MarkIcon player={currentPlayer} isPreview />
        </span>
      )}

      {isLastMove && !isWinningCell && (
        <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-400/70 dark:bg-cyan-400/70" />
      )}
    </motion.button>
  );
}
