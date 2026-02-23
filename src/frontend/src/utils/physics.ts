export function applyGravity(velocityY: number, delta: number, multiplier: number = 1): number {
  const gravity = -25 * multiplier;
  const newVelocity = velocityY + gravity * delta;
  return Math.max(newVelocity, -20);
}

export function checkCollision(
  playerPos: { x: number; y: number },
  playerSize: { width: number; height: number },
  objectPos: [number, number],
  objectSize: [number, number]
): { collided: boolean; side?: 'top' | 'bottom' | 'left' | 'right' } {
  const playerLeft = playerPos.x - playerSize.width / 2;
  const playerRight = playerPos.x + playerSize.width / 2;
  const playerTop = playerPos.y + playerSize.height / 2;
  const playerBottom = playerPos.y - playerSize.height / 2;

  const objectLeft = objectPos[0] - objectSize[0] / 2;
  const objectRight = objectPos[0] + objectSize[0] / 2;
  const objectTop = objectPos[1] + objectSize[1] / 2;
  const objectBottom = objectPos[1] - objectSize[1] / 2;

  const collided =
    playerRight > objectLeft &&
    playerLeft < objectRight &&
    playerTop > objectBottom &&
    playerBottom < objectTop;

  if (!collided) {
    return { collided: false };
  }

  const overlapLeft = playerRight - objectLeft;
  const overlapRight = objectRight - playerLeft;
  const overlapTop = playerTop - objectBottom;
  const overlapBottom = objectTop - playerBottom;

  const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

  if (minOverlap === overlapBottom) {
    return { collided: true, side: 'bottom' };
  } else if (minOverlap === overlapTop) {
    return { collided: true, side: 'top' };
  } else if (minOverlap === overlapLeft) {
    return { collided: true, side: 'left' };
  } else {
    return { collided: true, side: 'right' };
  }
}

export function checkWallCollision(
  playerPos: { x: number; y: number },
  playerSize: { width: number; height: number },
  wallPos: [number, number],
  wallSize: [number, number]
): { collided: boolean; side?: 'left' | 'right' } {
  const collision = checkCollision(playerPos, playerSize, wallPos, wallSize);
  
  if (!collision.collided) {
    return { collided: false };
  }

  if (collision.side === 'left' || collision.side === 'right') {
    return { collided: true, side: collision.side };
  }

  return { collided: false };
}
