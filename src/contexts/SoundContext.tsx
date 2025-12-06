import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface SoundContextType {
  isSoundEnabled: boolean;
  toggleSound: () => void;
  playSound: (sound: 'click' | 'correct' | 'wrong' | 'levelUp' | 'badge') => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

// Simple sound URLs (using Web Audio API for basic sounds)
const createBeep = (frequency: number, duration: number, type: OscillatorType = 'sine') => {
  return () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  };
};

const sounds = {
  click: createBeep(800, 0.1),
  correct: createBeep(523.25, 0.2), // C5
  wrong: createBeep(200, 0.3, 'sawtooth'),
  levelUp: () => {
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, i) => {
      setTimeout(() => createBeep(freq, 0.2)(), i * 150);
    });
  },
  badge: () => {
    const notes = [392, 523.25, 659.25, 783.99]; // G4, C5, E5, G5
    notes.forEach((freq, i) => {
      setTimeout(() => createBeep(freq, 0.15)(), i * 100);
    });
  },
};

export function SoundProvider({ children }: { children: ReactNode }) {
  const [isSoundEnabled, setIsSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('treasure_sound');
    return saved !== 'false';
  });

  const toggleSound = useCallback(() => {
    setIsSoundEnabled(prev => {
      const newValue = !prev;
      localStorage.setItem('treasure_sound', String(newValue));
      return newValue;
    });
  }, []);

  const playSound = useCallback((sound: keyof typeof sounds) => {
    if (isSoundEnabled) {
      try {
        sounds[sound]();
      } catch (e) {
        console.log('Audio not supported');
      }
    }
  }, [isSoundEnabled]);

  return (
    <SoundContext.Provider value={{ isSoundEnabled, toggleSound, playSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (context === undefined) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}
