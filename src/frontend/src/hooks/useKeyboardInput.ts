import { useEffect, useRef } from 'react';

export interface KeyboardState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  space: boolean;
  a: boolean;
  d: boolean;
  w: boolean;
  s: boolean;
  z: boolean;
  wasJumping: boolean;
}

export function useKeyboardInput() {
  const keysRef = useRef<KeyboardState>({
    left: false,
    right: false,
    up: false,
    down: false,
    space: false,
    a: false,
    d: false,
    w: false,
    s: false,
    z: false,
    wasJumping: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'arrowleft') keysRef.current.left = true;
      if (key === 'arrowright') keysRef.current.right = true;
      if (key === 'arrowup') keysRef.current.up = true;
      if (key === 'arrowdown') keysRef.current.down = true;
      if (key === ' ') {
        e.preventDefault();
        keysRef.current.space = true;
      }
      if (key === 'a') keysRef.current.a = true;
      if (key === 'd') keysRef.current.d = true;
      if (key === 'w') keysRef.current.w = true;
      if (key === 's') keysRef.current.s = true;
      if (key === 'z') keysRef.current.z = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'arrowleft') keysRef.current.left = false;
      if (key === 'arrowright') keysRef.current.right = false;
      if (key === 'arrowup') keysRef.current.up = false;
      if (key === 'arrowdown') keysRef.current.down = false;
      if (key === ' ') keysRef.current.space = false;
      if (key === 'a') keysRef.current.a = false;
      if (key === 'd') keysRef.current.d = false;
      if (key === 'w') keysRef.current.w = false;
      if (key === 's') keysRef.current.s = false;
      if (key === 'z') keysRef.current.z = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return keysRef.current;
}
