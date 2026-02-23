import { useEffect, useRef } from 'react';

export interface MouseState {
  leftButton: boolean;
  rightButton: boolean;
}

export function useMouseInput() {
  const mouseRef = useRef<MouseState>({
    leftButton: false,
    rightButton: false,
  });

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) mouseRef.current.leftButton = true;
      if (e.button === 2) mouseRef.current.rightButton = true;
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (e.button === 0) mouseRef.current.leftButton = false;
      if (e.button === 2) mouseRef.current.rightButton = false;
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return mouseRef.current;
}
