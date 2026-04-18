// src/App.jsx
import React, { useState, useEffect } from 'react';
import HeroStats from './components/HeroStats';
import EnemyStats from './components/EnemyStats';
import Controls from './components/Controls';
import Shop from './components/Shop';

// Начальные значения состояния
const INITIAL_STATE = {
  strength: 0,
  energy: 10,
  maxEnergy: 10,
  powerPerClick: 1,
  heroHp: 30,
  enemyHp: 50,
  enemyDamage: 2,
  isGameOver: false,
  message: ''
};

function App() {
  // 1. Инициализация состояния
  // Пытаемся загрузить из localStorage, иначе берем INITIAL_STATE
  const [gameState, setGameState] = useState(() => {
    const saved = localStorage.getItem('clickHeroSave');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  const [message, setMessage] = useState(gameState.message || '');

  // 2. Эффект для сохранения в localStorage при каждом изменении состояния
  useEffect(() => {
    localStorage.setItem('clickHeroSave', JSON.stringify(gameState));
  }, [gameState]);

  // 3. Логика проверки победы/поражения
  useEffect(() => {
    if (gameState.isGameOver) return;

    if (gameState.heroHp <= 0) {
      setGameState(prev => ({ ...prev, isGameOver: true }));
      setMessage('💀 Герой пал в бою...');
    } else if (gameState.enemyHp <= 0 || gameState.strength >= 100) {
      setGameState(prev => ({ ...prev, isGameOver: true }));
      setMessage('🏆 Вы победили!');
    }
  }, [gameState.heroHp, gameState.enemyHp, gameState.strength, gameState.isGameOver]);

  // 4. Функция Атаки
  const handleAttack = () => {
    if (gameState.isGameOver || gameState.energy <= 0) return;

    setGameState(prev => {
      // Расчет урона героя
      const newEnemyHp = prev.enemyHp - prev.powerPerClick;
      
      // Расчет ответного удара врага (только если враг еще жив после удара)
      // По логике задания: "Если enemyHp > 0, герой получает урон". 
      // Обычно проверяется после удара героя.
      let newHeroHp = prev.heroHp;
      if (newEnemyHp > 0) {
        newHeroHp = prev.heroHp - prev.enemyDamage;
      }

      return {
        ...prev,
        enemyHp: newEnemyHp,
        heroHp: newHeroHp,
        energy: prev.energy - 1,
        strength: prev.strength + prev.powerPerClick,
        isGameOver: false // Сбрасываем флаг, проверка будет в useEffect
      };
    });
  };

  // 5. Функция Отдыха
  const handleRest = () => {
    if (gameState.isGameOver) return;
    setGameState(prev => ({
      ...prev,
      energy: prev.maxEnergy
    }));
    setMessage('💤 Вы отдохнули и восстановили силы.');
    // Очищаем сообщение через 2 секунды
    setTimeout(() => setMessage(''), 2000);
  };

  // 6. Функция Покупки
  const handleBuy = (item) => {
    if (gameState.isGameOver) return;
    if (gameState.strength >= item.cost) {
      setGameState(prev => ({
        ...prev,
        strength: prev.strength - item.cost,
        powerPerClick: prev.powerPerClick + item.bonus
      }));
      setMessage(`✅ Улучшение "${item.name}" куплено!`);
      setTimeout(() => setMessage(''), 2000);
    } else {
      setMessage('❌ Недостаточно силы!');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  // 7. Функция Рестарта (Доп. задание)
  const handleRestart = () => {
    setGameState(INITIAL_STATE);
    setMessage('');
    localStorage.removeItem('clickHeroSave');
  };

  // Стили контейнера игры
  const appStyle = {
    maxWidth: '400px',
    margin: '20px auto',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center'
  };

  const messageStyle = {
    height: '20px',
    color: message.includes('❌') || message.includes('💀') ? 'red' : 'green',
    fontWeight: 'bold',
    marginBottom: '10px'
  };

  return (
    <div style={appStyle}>
      <h1>Click Hero</h1>
      
      {/* Блок сообщений */}
      <div style={messageStyle}>{message}</div>

      {/* Статистика */}
      <HeroStats 
        strength={gameState.strength} 
        energy={gameState.energy} 
        heroHp={gameState.heroHp} 
      />
      
      <EnemyStats 
        enemyName="Гоблин" 
        enemyHp={gameState.enemyHp} 
      />

      {/* Управление */}
      <Controls 
        onAttack={handleAttack} 
        onRest={handleRest} 
        onRestart={handleRestart}
        isGameOver={gameState.isGameOver} 
        energy={gameState.energy} 
      />

      {/* Магазин */}
      <Shop 
        strength={gameState.strength} 
        onBuy={handleBuy} 
      />
    </div>
  );
}

export default App;