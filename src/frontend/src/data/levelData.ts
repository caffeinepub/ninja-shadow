export interface Platform {
  position: [number, number];
  size: [number, number];
}

export interface Wall {
  position: [number, number];
  size: [number, number];
}

export interface Enemy {
  position: [number, number];
  patrolBounds: [number, number];
  health: number;
}

export interface Hazard {
  position: [number, number];
  damage: number;
}

export interface LevelData {
  startPosition: [number, number];
  endPosition: [number, number];
  platforms: Platform[];
  walls: Wall[];
  enemies: Enemy[];
  hazards: Hazard[];
}

export const levelData: LevelData = {
  startPosition: [-8, 2],
  endPosition: [25, 8],
  platforms: [
    // Starting platform
    { position: [-8, 0], size: [4, 0.5] },
    
    // First jump
    { position: [-3, 1.5], size: [3, 0.5] },
    
    // Gap with hazard below
    { position: [2, 2], size: [2.5, 0.5] },
    
    // Wall climb section
    { position: [6, 0], size: [2, 0.5] },
    
    // Upper platform after wall climb
    { position: [10, 5], size: [4, 0.5] },
    
    // Series of platforms
    { position: [15, 4], size: [2, 0.5] },
    { position: [18, 6], size: [2.5, 0.5] },
    
    // Final platform before goal
    { position: [22, 7], size: [3, 0.5] },
    { position: [25, 8], size: [3, 0.5] },
    
    // Ground platforms
    { position: [0, -2], size: [20, 0.5] },
  ],
  walls: [
    // Wall for climbing practice
    { position: [8, 2.5], size: [0.5, 5] },
    
    // Wall near end
    { position: [20, 5.5], size: [0.5, 3] },
  ],
  enemies: [
    { position: [-3, 2.5], patrolBounds: [-5, -1], health: 60 },
    { position: [10, 6], patrolBounds: [8, 12], health: 60 },
    { position: [18, 7], patrolBounds: [16, 20], health: 60 },
  ],
  hazards: [
    { position: [0, -1.5], damage: 50 },
    { position: [1, -1.5], damage: 50 },
    { position: [4, 0.5], damage: 50 },
    { position: [13, 3], damage: 50 },
    { position: [14, 3], damage: 50 },
  ],
};
