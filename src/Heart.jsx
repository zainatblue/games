import React from 'react';

const Heart = ({ type, x, duration, onTap, onMiss }) => (
  <div 
    className="heart-obj"
    style={{ left: `${x}vw`, animationDuration: `${duration}s` }}
    onTouchStart={onTap}
    onClick={onTap}
    onAnimationEnd={onMiss}
  >
    {type === 'CROWN' ? '👑' : '💙'}
  </div>
);

export default Heart;