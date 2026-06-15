import React, { useState } from 'react';
import { Header } from './components/Header';
import { BlockMenu } from './components/BlockMenu';
import { QuestionView } from './components/QuestionView';
import { Report } from './components/Report';
import { GameState, AnswerRecord } from './types';
import { blocks } from './data/blocks';

type ViewMode = 'menu' | 'block' | 'report';

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    xp: 0,
    completedBlocks: [],
    answers: []
  });
  
  const [view, setView] = useState<ViewMode>('menu');
  const [currentBlockId, setCurrentBlockId] = useState<string | null>(null);

  const handleSelectBlock = (blockId: string) => {
    setCurrentBlockId(blockId);
    setView('block');
  };

  const handleGainXp = (amount: number) => {
    setGameState(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  const handleLoseXp = (amount: number) => {
    setGameState(prev => ({ ...prev, xp: Math.max(0, prev.xp - amount) }));
  };

  const handleBlockComplete = (newAnswers: AnswerRecord[]) => {
    if (!currentBlockId) return;

    setGameState(prev => ({
      ...prev,
      completedBlocks: [...prev.completedBlocks, currentBlockId],
      answers: [...prev.answers, ...newAnswers]
    }));
    
    setCurrentBlockId(null);
    setView('menu');
  };

  const currentBlock = blocks.find(b => b.id === currentBlockId);

  const handleReset = () => {
    setGameState({ xp: 0, completedBlocks: [], answers: [] });
    setView('menu');
    setCurrentBlockId(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header xp={gameState.xp} />
      
      <main className="flex-1">
        {view === 'menu' && (
          <BlockMenu 
            blocks={blocks} 
            completedBlocks={gameState.completedBlocks}
            onSelectBlock={handleSelectBlock}
            onFinishGame={() => setView('report')}
          />
        )}
        
        {view === 'block' && currentBlock && (
          <QuestionView 
            block={currentBlock}
            onBlockComplete={handleBlockComplete}
            onGainXp={handleGainXp}
            onLoseXp={handleLoseXp}
            onReturnMenu={() => {
              setCurrentBlockId(null);
              setView('menu');
            }}
          />
        )}

        {view === 'report' && (
          <Report 
            gameState={gameState} 
            onReset={handleReset} 
          />
        )}
      </main>
    </div>
  );
}

