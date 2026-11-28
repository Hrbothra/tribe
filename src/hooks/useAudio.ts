import { useEffect, useRef } from 'react';
import { useExperience } from '../context/ExperienceContext';

export const useAudio = (ambientUrl?: string) => {
  const { audioEnabled, ambientVolume, interactionVolume } = useExperience();
  const ambientRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioEnabled && ambientUrl) {
      if (!ambientRef.current) {
        ambientRef.current = new Audio(ambientUrl);
        ambientRef.current.loop = true;
      }
      ambientRef.current.volume = ambientVolume;
      ambientRef.current.play().catch(e => console.warn('Audio play blocked:', e));
    } else {
      ambientRef.current?.pause();
    }

    return () => {
      ambientRef.current?.pause();
      ambientRef.current = null;
    };
  }, [audioEnabled, ambientUrl, ambientVolume]);

  const playInteractionSound = (type: 'hover' | 'click' | 'transition' = 'hover') => {
    if (!audioEnabled) return;
    
    // In a real app, these would be small static assets
    const sounds = {
      hover: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
      click: 'https://assets.mixkit.co/active_storage/sfx/2568/2570-preview.mp3',
      transition: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'
    };

    const audio = new Audio(sounds[type]);
    audio.volume = interactionVolume;
    audio.play().catch(() => {});
  };

  return { playInteractionSound };
};
