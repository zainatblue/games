import React from 'react';

const HUD = ({ timer, score, lives }) => (
  <div className="hud">
    <div>🕒 {timer}s</div>
    <div>⭐ {score}</div>
    <div>{'💙'.repeat(Math.max(0, lives))}</div>
  </div>
);

export default HUD;