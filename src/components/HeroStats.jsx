// src/components/HeroStats.jsx
import React from 'react';

const HeroStats = ({ strength, energy, heroHp }) => {
  // Простые стили для блока
  const style = {
    border: '2px solid #4CAF50',
    padding: '10px',
    borderRadius: '8px',
    marginBottom: '10px',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={style}>
      <h3>🦸 Герой</h3>
      <p>❤️ Здоровье: {heroHp}</p>
      <p>⚡ Энергия: {energy}</p>
      <p>💪 Сила: {strength}</p>
    </div>
  );
};

export default HeroStats;