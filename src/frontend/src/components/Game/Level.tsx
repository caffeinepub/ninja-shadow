import { useRef } from 'react';
import * as THREE from 'three';
import Enemy from './Enemy';
import Hazard from './Hazard';
import type { LevelData } from '../../data/levelData';

interface LevelProps {
  levelData: LevelData;
}

export default function Level({ levelData }: LevelProps) {
  const backgroundRef = useRef<THREE.Mesh>(null);

  return (
    <group>
      {/* Background */}
      <mesh ref={backgroundRef} position={[0, 0, -5]}>
        <planeGeometry args={[50, 30]} />
        <meshBasicMaterial color="#1a0a2e" />
      </mesh>

      {/* Platforms */}
      {levelData.platforms.map((platform, index) => (
        <mesh key={`platform-${index}`} position={[...platform.position, 0]}>
          <boxGeometry args={[...platform.size, 0.2]} />
          <meshStandardMaterial color="#2d1b4e" />
        </mesh>
      ))}

      {/* Walls */}
      {levelData.walls.map((wall, index) => (
        <mesh key={`wall-${index}`} position={[...wall.position, 0]}>
          <boxGeometry args={[...wall.size, 0.2]} />
          <meshStandardMaterial color="#3d2b5e" />
        </mesh>
      ))}

      {/* Enemies */}
      {levelData.enemies.map((enemy, index) => (
        <Enemy
          key={`enemy-${index}`}
          startPosition={enemy.position}
          patrolBounds={enemy.patrolBounds}
          enemyData={enemy}
        />
      ))}

      {/* Hazards */}
      {levelData.hazards.map((hazard, index) => (
        <Hazard key={`hazard-${index}`} position={hazard.position} />
      ))}

      {/* End point marker */}
      <mesh position={[...levelData.endPosition, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 2, 8]} />
        <meshStandardMaterial color="#aa44ff" emissive="#aa44ff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}
