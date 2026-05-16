import React, { useState, useEffect, useRef } from 'react';
import HUD from './HUD.jsx';
import Heart from './Heart.jsx';

const GameScreen = ({ onEnd }) => {
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(30);
  const [lives, setLives] = useState(3);
  const [hearts, setHearts] = useState([]);
  
  const heartIdRef = useRef(0);
  const timerRef = useRef();
  const spawnerRef = useRef();
  const scoreRef = useRef(0);

  useEffect(() => { scoreRef.current = score; }, [score]);

  const endGame = () => {
    onEnd(scoreRef.current);
  };

  useEffect(() => {
    // Timer Loop
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Spawner Loop
    spawnerRef.current = setInterval(() => {
      const id = heartIdRef.current++;
      const type = Math.random() > 0.85 ? 'CROWN' : 'HEART';
      const x = Math.random() * 80 + 5;
      const duration = 2.5 + Math.random() * 1.5;
      
      setHearts(prev => [...prev, { id, type, x, duration }]);
    }, 700);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(spawnerRef.current);
    };
  }, []);

  const handleTap = (id, type) => {
    setScore(prev => prev + (type === 'CROWN' ? 5 : 1));
    setHearts(prev => prev.filter(h => h.id !== id));
  };

  const handleMiss = (id) => {
    setLives(prev => {
      const next = prev - 1;
      if (next <= 0) endGame();
      return next;
    });
    setHearts(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="screen" style={{ position: 'relative' }}>
      <HUD timer={timer} score={score} lives={lives} />
      {hearts.map(h => (
        <Heart 
          key={h.id} 
          {...h} 
          onTap={() => handleTap(h.id, h.type)} 
          onMiss={() => handleMiss(h.id)} 
        />
      ))}
    </div>
  );
};

export default GameScreen;