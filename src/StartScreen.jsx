import React from 'react';

const StartScreen = ({ onStart }) => (
  <div className="screen">
    <h1>Tangkap Hati Princess! 👑</h1>
    <p>Khusus buat Nat, princess kesayangan 💙</p>
    <button 
      className="btn-main" 
      onTouchStart={(e) => { e.preventDefault(); onStart(); }} 
      onClick={onStart}
    >
      Mulai Main!
    </button>
  </div>
);

export default StartScreen;