import { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface HazardProps {
  position: [number, number];
}

export default function Hazard({ position }: HazardProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textureRef = useRef<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load('/assets/generated/spike-trap.png', (texture) => {
      texture.minFilter = THREE.NearestFilter;
      texture.magFilter = THREE.NearestFilter;
      textureRef.current = texture;
    });
  }, []);

  return (
    <mesh ref={meshRef} position={[...position, 0]}>
      <planeGeometry args={[0.8, 0.8]} />
      <meshStandardMaterial
        map={textureRef.current}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
