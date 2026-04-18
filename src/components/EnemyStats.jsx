// src/components/EnemyStats.jsx
import React from 'react';

const EnemyStats = ({ enemyName, enemyHp }) => {
  const style = {
    border: '2px solid #f44336',
    padding: '10px',
    borderRadius: '8px',
    marginBottom: '10px',
    backgroundColor: '#ffebee'
  };

  return (
    <div style={style}>
      <h3>👹 {enemyName}</h3>
      <p>❤️ Здоровье врага: {enemyHp}</p>
    </div>
  );
};

export default EnemyStats;