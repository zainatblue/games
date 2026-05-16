import React from 'react';

const EndScreen = ({ score, onRestart }) => {
  const isHigh = score > 15;

  return (
    <div className="screen">
      {isHigh && (
        <div className="confetti-container">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="confetti" 
              style={{ left: `${Math.random() * 100}vw`, animationDelay: `${Math.random() * 2}s` }} 
            />
          ))}
        </div>
      )}
      <h1>{isHigh ? "Wah Nat jago!" : "Hehe gapapa Nat~"}</h1>
      <p>
        {isHigh ? "Pantas dong jadi princess! 👑💙" : "Tetap princess kok, tapi princess bau 😂💙"}
      </p>
      <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Udah mandi belum hari ini? 🚿</p>
      
      <button 
        className="btn-main" 
        onTouchStart={(e) => { e.preventDefault(); onRestart(); }} 
        onClick={onRestart}
      >
        Main Lagi
      </button>
    </div>
  );
};

export default EndScreen;