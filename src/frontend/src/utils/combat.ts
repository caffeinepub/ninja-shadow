import * as THREE from 'three';

export function calculateAttackHitbox(
  playerPos: THREE.Vector3,
  facingRight: boolean
): { x: number; y: number; radius: number } {
  const offset = facingRight ? 1 : -1;
  return {
    x: playerPos.x + offset,
    y: playerPos.y,
    radius: 1.2,
  };
}

export function applyDamage(comboLevel: number): number {
  const baseDamage = 20;
  const comboMultiplier = 1 + (comboLevel - 1) * 0.3;
  return Math.floor(baseDamage * comboMultiplier);
}
