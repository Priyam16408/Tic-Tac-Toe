import { useState } from 'react';
import { motion } from 'framer-motion';
import { ActionButtons } from './components/ActionButtons';
import { Board } from './components/Board';
import { GameControls } from './components/GameControls';
import { GameStatus } from './components/GameStatus';
import { Header } from './components/Header';
import { HistoryModal } from './components/HistoryModal';
import { ScoreBoard } from './components/ScoreBoard';
import { useGameState } from './hooks/useGameState';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const {
    board,
    currentPlayer,
    mode,
    difficulty,
    scores,
    matchHistory,
    gameResult,
    isAiThinking,
    elapsedSeconds,
    soundEnabled,
    canUndo,
    moveCount,
    lastMoveIndex,
    makeMove,
    undoMove,
    restartRound,
    newGame,
    changeMode,
    changeDifficulty,
    toggleSound,
    clearHistory,
  } = useGameState();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/40 to-cyan-50/50 px-4 py-6 text-slate-900 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/60 dark:text-slate-100">
      {/* Subtle Ambient Background Glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/15" />

      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 flex w-full max-w-md flex-col gap-4 rounded-[2rem] border border-white/60 bg-white/75 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/40 sm:p-6"
      >
        <Header
          isDark={isDark}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          historyCount={matchHistory.length}
          onOpenHistory={() => setIsHistoryOpen(true)}
        />

        <GameControls
          mode={mode}
          difficulty={difficulty}
          onChangeMode={changeMode}
          onChangeDifficulty={changeDifficulty}
        />

        <ScoreBoard
          scores={scores}
          currentPlayer={currentPlayer}
          gameResult={gameResult}
          mode={mode}
        />

        <GameStatus
          currentPlayer={currentPlayer}
          gameResult={gameResult}
          isAiThinking={isAiThinking}
          elapsedSeconds={elapsedSeconds}
          moveCount={moveCount}
          mode={mode}
        />

        <Board
          board={board}
          currentPlayer={currentPlayer}
          gameResult={gameResult}
          isAiThinking={isAiThinking}
          lastMoveIndex={lastMoveIndex}
          onCellClick={makeMove}
        />

        <ActionButtons
          canUndo={canUndo}
          onUndo={undoMove}
          onRestart={restartRound}
          onNewGame={newGame}
        />
      </motion.main>

      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        matchHistory={matchHistory}
        onClearHistory={clearHistory}
      />
    </div>
  );
}

export default App;
