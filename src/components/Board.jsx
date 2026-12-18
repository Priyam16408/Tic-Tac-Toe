import { motion } from 'framer-motion';
import { PLAYERS, WINNING_LINES } from '../constants/gameConfig';
import { Cell } from './Cell';

export function Board({
  board,
  currentPlayer,
  gameResult,
  isAiThinking,
  lastMoveIndex,
  onCellClick,
}) {
  const winningLine = gameResult?.line ?? [];
  const lineIndex = gameResult?.lineIndex ?? null;
  const lineConfig = lineIndex !== null ? WINNING_LINES[lineIndex] : null;

  const lineStrokeColor =
    gameResult?.winner === PLAYERS.X ? '#06b6d4' : '#f43f5e';

  return (
    <div className="relative mx-auto w-full max-w-[360px] rounded-3xl border border-slate-200/80 bg-slate-100/70 p-3 shadow-inner backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/60">
      <div className="relative grid grid-cols-3 gap-2.5 sm:gap-3">
        {board.map((cellValue, index) => (
          <Cell
            key={index}
            index={index}
            value={cellValue}
            currentPlayer={currentPlayer}
            isWinningCell={winningLine.includes(index)}
            isLastMove={lastMoveIndex === index}
            disabled={Boolean(gameResult) || isAiThinking}
            onClick={onCellClick}
          />
        ))}

        {/* Animated Winning Line Overlay */}
        {lineConfig && (
          <svg
            viewBox="0 0 300 300"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <motion.line
              x1={lineConfig.coords.x1}
              y1={lineConfig.coords.y1}
              x2={lineConfig.coords.x2}
              y2={lineConfig.coords.y2}
              stroke={lineStrokeColor}
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.95 }}
              transition={{ duration: 0.42, delay: 0.12, ease: 'easeInOut' }}
              style={{
                filter: `drop-shadow(0 0 10px ${lineStrokeColor})`,
              }}
            />
          </svg>
        )}
      </div>
    </div>
  );
}
