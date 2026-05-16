import React, { useState } from 'react';
import StartScreen from "./StartScreen";
import GameScreen from "./GameScreen";
import EndScreen from "./EndScreen";
import './index.css';

function App() {
  const [gameState, setGameState] = useState('IDLE'); // IDLE, PLAYING, ENDED
  const [score, setScore] = useState(0);

  const handleStart = () => {
    setScore(0);
    setGameState('PLAYING');
  };

  const handleEnd = (finalScore) => {
    setScore(finalScore);
    setGameState('ENDED');
  };

  return (
    <div className="app-container">
      {gameState === 'IDLE' && <StartScreen onStart={handleStart} />}
      {gameState === 'PLAYING' && <GameScreen onEnd={handleEnd} />}
      {gameState === 'ENDED' && <EndScreen score={score} onRestart={handleStart} />}
    </div>
  );
}

export default App;
