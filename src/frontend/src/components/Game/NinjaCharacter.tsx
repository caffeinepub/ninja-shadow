import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useKeyboardInput } from '../../hooks/useKeyboardInput';
import { useMouseInput } from '../../hooks/useMouseInput';
import { checkCollision, checkWallCollision, applyGravity } from '../../utils/physics';
import { calculateAttackHitbox, applyDamage } from '../../utils/combat';
import type { LevelData } from '../../data/levelData';

interface NinjaCharacterProps {
  startPosition: [number, number];
  onHealthChange: (health: number) => void;
  onComboChange: (combo: number) => void;
  isGameOver: boolean;
  cameraRef: React.MutableRefObject<any>;
  playerPosRef: React.MutableRefObject<{ x: number; y: number }>;
  levelData: LevelData;
}

export default function NinjaCharacter({
  startPosition,
  onHealthChange,
  onComboChange,
  isGameOver,
  cameraRef,
  playerPosRef,
  levelData,
}: NinjaCharacterProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const velocityRef = useRef({ x: 0, y: 0 });
  const [health, setHealth] = useState(100);
  const [combo, setCombo] = useState(0);
  const comboTimerRef = useRef<number>(0);
  const attackCooldownRef = useRef<number>(0);
  const isGroundedRef = useRef(false);
  const isOnWallRef = useRef<'left' | 'right' | null>(null);
  const facingRightRef = useRef(true);
  const isAttackingRef = useRef(false);
  const attackFrameRef = useRef(0);
  const invulnerableRef = useRef(0);
  const lastCheckpointRef = useRef<[number, number]>(startPosition);
  const damageFlashRef = useRef(0);

  const keys = useKeyboardInput();
  const mouse = useMouseInput();

  const textureRef = useRef<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load('/assets/generated/ninja-sprite.png', (texture) => {
      texture.minFilter = THREE.NearestFilter;
      texture.magFilter = THREE.NearestFilter;
      textureRef.current = texture;
    });
  }, []);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.set(startPosition[0], startPosition[1], 0);
      velocityRef.current = { x: 0, y: 0 };
      isGroundedRef.current = false;
      isOnWallRef.current = null;
    }
  }, [startPosition]);

  useFrame((_, delta) => {
    if (!meshRef.current || isGameOver) return;

    const mesh = meshRef.current;
    const velocity = velocityRef.current;
    const pos = mesh.position;

    // Update timers
    if (comboTimerRef.current > 0) {
      comboTimerRef.current -= delta;
      if (comboTimerRef.current <= 0) {
        setCombo(0);
        onComboChange(0);
      }
    }

    if (attackCooldownRef.current > 0) {
      attackCooldownRef.current -= delta;
    }

    if (invulnerableRef.current > 0) {
      invulnerableRef.current -= delta;
    }

    if (damageFlashRef.current > 0) {
      damageFlashRef.current -= delta;
    }

    if (isAttackingRef.current) {
      attackFrameRef.current += delta * 15;
      if (attackFrameRef.current >= 8) {
        isAttackingRef.current = false;
        attackFrameRef.current = 0;
      }
    }

    // Movement
    const moveSpeed = 5;
    const jumpForce = 8;
    const wallJumpForce = { x: 6, y: 8 };

    if (!isAttackingRef.current) {
      if (keys.left || keys.a) {
        velocity.x = -moveSpeed;
        facingRightRef.current = false;
      } else if (keys.right || keys.d) {
        velocity.x = moveSpeed;
        facingRightRef.current = true;
      } else {
        velocity.x *= 0.8;
      }
    } else {
      velocity.x *= 0.95;
    }

    // Jumping
    if ((keys.space || keys.up) && !keys.wasJumping) {
      if (isGroundedRef.current) {
        velocity.y = jumpForce;
        isGroundedRef.current = false;
      } else if (isOnWallRef.current) {
        const direction = isOnWallRef.current === 'left' ? 1 : -1;
        velocity.x = wallJumpForce.x * direction;
        velocity.y = wallJumpForce.y;
        isOnWallRef.current = null;
        facingRightRef.current = direction > 0;
      }
    }
    keys.wasJumping = keys.space || keys.up;

    // Attack
    if ((keys.z || mouse.leftButton) && attackCooldownRef.current <= 0 && !isAttackingRef.current) {
      isAttackingRef.current = true;
      attackFrameRef.current = 0;
      attackCooldownRef.current = 0.3;
      
      const newCombo = combo + 1;
      setCombo(newCombo);
      onComboChange(newCombo);
      comboTimerRef.current = 1.0;

      // Check for enemy hits
      const hitbox = calculateAttackHitbox(pos, facingRightRef.current);
      levelData.enemies.forEach((enemy) => {
        if (enemy.health > 0) {
          const enemyPos = enemy.position;
          const distance = Math.sqrt(
            Math.pow(hitbox.x - enemyPos[0], 2) + Math.pow(hitbox.y - enemyPos[1], 2)
          );
          if (distance < hitbox.radius + 0.5) {
            const damage = applyDamage(newCombo);
            enemy.health -= damage;
          }
        }
      });
    }

    // Gravity and wall sliding
    if (!isGroundedRef.current) {
      if (isOnWallRef.current && velocity.y < 0) {
        velocity.y = applyGravity(velocity.y, delta, 0.3);
      } else {
        velocity.y = applyGravity(velocity.y, delta);
      }
    }

    // Update position
    const newX = pos.x + velocity.x * delta;
    const newY = pos.y + velocity.y * delta;

    // Collision detection
    const playerSize = { width: 0.8, height: 1.2 };
    isGroundedRef.current = false;
    isOnWallRef.current = null;

    // Check platform collisions
    for (const platform of levelData.platforms) {
      const collision = checkCollision(
        { x: newX, y: newY },
        playerSize,
        platform.position,
        platform.size
      );

      if (collision.collided) {
        if (collision.side === 'bottom' && velocity.y <= 0) {
          pos.y = platform.position[1] + platform.size[1] / 2 + playerSize.height / 2;
          velocity.y = 0;
          isGroundedRef.current = true;
          lastCheckpointRef.current = [pos.x, pos.y];
        } else if (collision.side === 'top' && velocity.y > 0) {
          pos.y = platform.position[1] - platform.size[1] / 2 - playerSize.height / 2;
          velocity.y = 0;
        } else if (collision.side === 'left') {
          pos.x = platform.position[0] - platform.size[0] / 2 - playerSize.width / 2;
          velocity.x = 0;
          if (!isGroundedRef.current && velocity.y < 0) {
            isOnWallRef.current = 'left';
          }
        } else if (collision.side === 'right') {
          pos.x = platform.position[0] + platform.size[0] / 2 + playerSize.width / 2;
          velocity.x = 0;
          if (!isGroundedRef.current && velocity.y < 0) {
            isOnWallRef.current = 'right';
          }
        }
      }
    }

    // Check wall collisions
    for (const wall of levelData.walls) {
      const wallCollision = checkWallCollision(
        { x: newX, y: newY },
        playerSize,
        wall.position,
        wall.size
      );

      if (wallCollision.collided) {
        if (wallCollision.side === 'left') {
          pos.x = wall.position[0] - wall.size[0] / 2 - playerSize.width / 2;
          velocity.x = 0;
          if (!isGroundedRef.current && velocity.y < 0) {
            isOnWallRef.current = 'left';
          }
        } else if (wallCollision.side === 'right') {
          pos.x = wall.position[0] + wall.size[0] / 2 + playerSize.width / 2;
          velocity.x = 0;
          if (!isGroundedRef.current && velocity.y < 0) {
            isOnWallRef.current = 'right';
          }
        }
      }
    }

    if (!isGroundedRef.current && !isOnWallRef.current) {
      pos.x = newX;
      pos.y = newY;
    } else if (isGroundedRef.current) {
      pos.x = newX;
    } else if (isOnWallRef.current) {
      pos.y = newY;
    }

    // Check hazard collisions
    if (invulnerableRef.current <= 0) {
      for (const hazard of levelData.hazards) {
        const hazardCollision = checkCollision(
          { x: pos.x, y: pos.y },
          playerSize,
          hazard.position,
          [0.8, 0.8]
        );

        if (hazardCollision.collided) {
          const newHealth = Math.max(0, health - hazard.damage);
          setHealth(newHealth);
          onHealthChange(newHealth);
          invulnerableRef.current = 1.0;
          damageFlashRef.current = 0.3;

          if (newHealth <= 0) {
            pos.x = lastCheckpointRef.current[0];
            pos.y = lastCheckpointRef.current[1];
            velocity.x = 0;
            velocity.y = 0;
          }
        }
      }

      // Check enemy collisions
      for (const enemy of levelData.enemies) {
        if (enemy.health > 0) {
          const enemyCollision = checkCollision(
            { x: pos.x, y: pos.y },
            playerSize,
            enemy.position,
            [1, 1]
          );

          if (enemyCollision.collided) {
            const newHealth = Math.max(0, health - 10);
            setHealth(newHealth);
            onHealthChange(newHealth);
            invulnerableRef.current = 1.0;
            damageFlashRef.current = 0.3;

            // Knockback
            const knockbackDir = pos.x < enemy.position[0] ? -1 : 1;
            velocity.x = knockbackDir * 5;
            velocity.y = 3;
          }
        }
      }
    }

    // Death from falling
    if (pos.y < -15) {
      pos.x = lastCheckpointRef.current[0];
      pos.y = lastCheckpointRef.current[1];
      velocity.x = 0;
      velocity.y = 0;
      const newHealth = Math.max(0, health - 30);
      setHealth(newHealth);
      onHealthChange(newHealth);
      invulnerableRef.current = 1.0;
      damageFlashRef.current = 0.3;
    }

    // Camera follow
    if (cameraRef.current) {
      const targetX = pos.x;
      const currentX = cameraRef.current.position.x;
      cameraRef.current.position.x = currentX + (targetX - currentX) * 0.1;
      
      const targetY = Math.max(0, pos.y);
      const currentY = cameraRef.current.position.y;
      cameraRef.current.position.y = currentY + (targetY - currentY) * 0.1;
    }

    playerPosRef.current = { x: pos.x, y: pos.y };

    // Update material color for damage flash
    if (meshRef.current.material instanceof THREE.MeshStandardMaterial) {
      if (damageFlashRef.current > 0) {
        meshRef.current.material.color.setHex(0xff4444);
      } else {
        meshRef.current.material.color.setHex(0xffffff);
      }
    }
  });

  return (
    <mesh ref={meshRef} position={[startPosition[0], startPosition[1], 0]}>
      <planeGeometry args={[0.8, 1.2]} />
      <meshStandardMaterial
        map={textureRef.current}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
