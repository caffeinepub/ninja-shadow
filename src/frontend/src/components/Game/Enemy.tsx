import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEnemyAI } from '../../hooks/useEnemyAI';

interface EnemyProps {
  startPosition: [number, number];
  patrolBounds: [number, number];
  enemyData: any;
}

export default function Enemy({ startPosition, patrolBounds, enemyData }: EnemyProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textureRef = useRef<THREE.Texture | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  const { position, direction } = useEnemyAI(startPosition, patrolBounds, 2);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load('/assets/generated/enemy-guard.png', (texture) => {
      texture.minFilter = THREE.NearestFilter;
      texture.magFilter = THREE.NearestFilter;
      textureRef.current = texture;
    });
  }, []);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.x = position.x;
      meshRef.current.position.y = position.y;
      meshRef.current.scale.x = direction > 0 ? 1 : -1;

      if (enemyData.health <= 0 && isVisible) {
        setIsVisible(false);
      }
    }
  });

  if (!isVisible) return null;

  return (
    <mesh ref={meshRef} position={[startPosition[0], startPosition[1], 0]}>
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial
        map={textureRef.current}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
