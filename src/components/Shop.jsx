// src/components/Shop.jsx
import React from 'react';

// Данные улучшений вынесены в константу, так как они статичны
const UPGRADES = [
  {id: 1, name: 'Меч', cost: 10, bonus: 1, icon: '⚔️'},
  {id: 2, name: 'Топор', cost: 25, bonus: 3, icon: '🪓'},
  {id: 3, name: 'Артефакт', cost: 50, bonus: 5, icon: '💎'}
];

const Shop = ({ strength, onBuy }) => {
  const containerStyle = {
    border: '1px solid #ddd',
    padding: '10px',
    borderRadius: '8px',
    backgroundColor: '#fff'
  };

  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #eee',
    padding: '5px 0'
  };

  return (
    <div style={containerStyle}>
      <h3>🏪 Магазин</h3>
      {UPGRADES.map(item => (
        <div key={item.id} style={itemStyle}>
          <div>
            <span>{item.icon} {item.name}</span>
            <div style={{fontSize: '12px', color: '#666'}}>
              +{item.bonus} к урону | Цена: {item.cost} силы
            </div>
          </div>
          <button
            onClick={() => onBuy(item)}
            disabled={strength < item.cost}
            style={{
              padding: '5px 10px',
              backgroundColor: strength >= item.cost ? '#4CAF50' : '#ccc',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: strength >= item.cost ? 'pointer' : 'not-allowed'
            }}
          >
            Купить
          </button>
        </div>
      ))}
    </div>
  );
};

export default Shop;