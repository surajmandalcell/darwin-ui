import { createContext, useContext } from 'react';

interface AnimationSpeed {
  speed: number;
  setSpeed: (speed: number) => void;
  getDuration: (baseDuration: number) => number;
}

export const DEFAULT_SPEED = 1;

export const AnimationSpeedContext = createContext<AnimationSpeed>({
  speed: DEFAULT_SPEED,
  setSpeed: () => {},
  getDuration: duration => duration,
});

export function useAnimationSpeed() {
  return useContext(AnimationSpeedContext);
}
