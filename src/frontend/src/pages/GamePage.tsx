import { useState, useEffect, useRef } from 'react';
import GameCanvas from '../components/Game/GameCanvas';
import HealthBar from '../components/Game/UI/HealthBar';
import ComboCounter from '../components/Game/UI/ComboCounter';
import GameOverScreen from '../components/Game/UI/GameOverScreen';
import GameInstructions from '../components/Game/UI/GameInstructions';

export default function GamePage() {
  const [health, setHealth] = useState(100);
  const [maxHealth] = useState(100);
  const [combo, setCombo] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const gameKey = useRef(0);

  useEffect(() => {
    if (health <= 0 && !isGameOver) {
      setIsGameOver(true);
    }
  }, [health, isGameOver]);

  const handleRestart = () => {
    gameKey.current += 1;
    setHealth(100);
    setCombo(0);
    setIsGameOver(false);
  };

  const handleStartGame = () => {
    setShowInstructions(false);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[oklch(0.15_0.05_280)] to-[oklch(0.08_0.08_280)]">
      {showInstructions ? (
        <GameInstructions onStart={handleStartGame} />
      ) : (
        <>
          <div className="absolute top-0 left-0 right-0 z-10 p-4 flex justify-between items-start">
            <HealthBar current={health} max={maxHealth} />
            <ComboCounter combo={combo} />
          </div>
          
          <GameCanvas
            key={gameKey.current}
            onHealthChange={setHealth}
            onComboChange={setCombo}
            isGameOver={isGameOver}
          />
          
          {isGameOver && <GameOverScreen onRestart={handleRestart} />}
        </>
      )}
    </div>
  );
}
