"use client";

import { useState, type ReactNode } from 'react';
import { AnimationSpeedContext, DEFAULT_SPEED } from './use_animation_speed';

const STORAGE_KEY = 'darwin-animation-speed';

function readSpeed() {
  if (typeof window === 'undefined') return DEFAULT_SPEED;
  const saved = parseFloat(localStorage.getItem(STORAGE_KEY) ?? '');
  return saved >= 0.25 && saved <= 3 ? saved : DEFAULT_SPEED;
}

export function AnimationSpeedProvider({ children }: { children: ReactNode }) {
  const [speed, setSpeedState] = useState(readSpeed);

  // Save to localStorage when speed changes
  const setSpeed = (newSpeed: number) => {
    const clamped = Math.max(0.25, Math.min(3, newSpeed));
    setSpeedState(clamped);
    localStorage.setItem(STORAGE_KEY, String(clamped));

    // Update CSS variable for non-framer animations
    document.documentElement.style.setProperty('--animation-speed', String(clamped));
  };

  // Helper to calculate adjusted duration (higher speed = lower duration)
  const getDuration = (baseDuration: number) => {
    return baseDuration / speed;
  };

  return (
    <AnimationSpeedContext.Provider value={{ speed, setSpeed, getDuration }}>
      {children}
    </AnimationSpeedContext.Provider>
  );
}
