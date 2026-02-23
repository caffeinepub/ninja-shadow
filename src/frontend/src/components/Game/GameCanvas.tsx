import { Canvas } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei';
import { Suspense, useRef, useEffect } from 'react';
import NinjaCharacter from './NinjaCharacter';
import Level from './Level';
import { levelData } from '../../data/levelData';

interface GameCanvasProps {
  onHealthChange: (health: number) => void;
  onComboChange: (combo: number) => void;
  isGameOver: boolean;
}

export default function GameCanvas({ onHealthChange, onComboChange, isGameOver }: GameCanvasProps) {
  const cameraRef = useRef<any>(null);
  const playerPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleResize = () => {
      if (cameraRef.current) {
        const aspect = window.innerWidth / window.innerHeight;
        cameraRef.current.left = -10 * aspect;
        cameraRef.current.right = 10 * aspect;
        cameraRef.current.updateProjectionMatrix();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Canvas
      className="w-full h-full"
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
    >
      <OrthographicCamera
        ref={cameraRef}
        makeDefault
        zoom={40}
        position={[0, 0, 10]}
        near={0.1}
        far={1000}
      />
      
      <ambientLight intensity={0.4} color="#8855ff" />
      <directionalLight position={[5, 5, 5]} intensity={0.6} color="#aa88ff" />
      <directionalLight position={[-5, -5, 5]} intensity={0.3} color="#5533aa" />
      
      <fog attach="fog" args={['#1a0a2e', 15, 40]} />
      
      <Suspense fallback={null}>
        <Level levelData={levelData} />
        <NinjaCharacter
          startPosition={levelData.startPosition}
          onHealthChange={onHealthChange}
          onComboChange={onComboChange}
          isGameOver={isGameOver}
          cameraRef={cameraRef}
          playerPosRef={playerPosRef}
          levelData={levelData}
        />
      </Suspense>
    </Canvas>
  );
}
