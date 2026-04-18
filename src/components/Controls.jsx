// src/components/Controls.jsx
import React from 'react';

const Controls = ({ onAttack, onRest, onRestart, isGameOver, energy }) => {
  const containerStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '10px'
  };

  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#2196F3',
    color: 'white',
    border: 'none',
    borderRadius: '4px'
  };

  const disabledStyle = {
    ...buttonStyle,
    backgroundColor: '#ccc',
    cursor: 'not-allowed'
  };

  return (
    <div style={containerStyle}>
      <button 
        style={isGameOver || energy === 0 ? disabledStyle : buttonStyle}
        onClick={onAttack}
        disabled={isGameOver || energy === 0}
      >
        ⚔️ Атаковать
      </button>
      
      <button 
        style={isGameOver ? disabledStyle : buttonStyle}
        onClick={onRest}
        disabled={isGameOver}
      >
        🛌 Отдохнуть
      </button>

      {isGameOver && (
        <button 
          style={{...buttonStyle, backgroundColor: '#ff9800'}}
          onClick={onRestart}
        >
          🔄 Начать заново
        </button>
      )}
    </div>
  );
};

export default Controls;