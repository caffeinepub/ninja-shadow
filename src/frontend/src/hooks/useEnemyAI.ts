import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function useEnemyAI(
  startPosition: [number, number],
  patrolBounds: [number, number],
  speed: number
) {
  const positionRef = useRef({ x: startPosition[0], y: startPosition[1] });
  const directionRef = useRef(1);

  useFrame((_, delta) => {
    const pos = positionRef.current;
    pos.x += directionRef.current * speed * delta;

    if (pos.x >= patrolBounds[1]) {
      pos.x = patrolBounds[1];
      directionRef.current = -1;
    } else if (pos.x <= patrolBounds[0]) {
      pos.x = patrolBounds[0];
      directionRef.current = 1;
    }
  });

  return {
    position: positionRef.current,
    direction: directionRef.current,
  };
}
