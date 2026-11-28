import React, { createContext, useContext, useState, useEffect } from 'react';

export type ExperienceMode = 'explore' | 'story' | 'focus';

interface ExperienceContextType {
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  audioEnabled: boolean;
  setAudioEnabled: (enabled: boolean) => void;
  ambientVolume: number;
  setAmbientVolume: (volume: number) => void;
  interactionVolume: number;
  setInteractionVolume: (volume: number) => void;
  
  // Presentation Mode
  presentationMode: boolean;
  setPresentationMode: (enabled: boolean) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  subStep: number;
  setSubStep: (step: number) => void;
  totalSteps: number;
  setTotalSteps: (steps: number) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const ExperienceContext = createContext<ExperienceContextType | undefined>(undefined);

export const useExperience = () => {
  const context = useContext(ExperienceContext);
  if (!context) throw new Error('useExperience must be used within ExperienceProvider');
  return context;
};

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ExperienceMode>('explore');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [ambientVolume, setAmbientVolume] = useState(0.4);
  const [interactionVolume, setInteractionVolume] = useState(0.2);

  // Presentation State
  const [presentationMode, setPresentationMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [subStep, setSubStep] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);

  // Persistence
  useEffect(() => {
    const savedMode = localStorage.getItem('experienceMode') as ExperienceMode;
    if (savedMode) setMode(savedMode);
    const savedAudio = localStorage.getItem('audioEnabled') === 'true';
    setAudioEnabled(savedAudio);
    const savedPres = localStorage.getItem('presentationMode') === 'true';
    setPresentationMode(savedPres);
  }, []);

  useEffect(() => {
    localStorage.setItem('experienceMode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('audioEnabled', String(audioEnabled));
  }, [audioEnabled]);

  useEffect(() => {
    localStorage.setItem('presentationMode', String(presentationMode));
  }, [presentationMode]);

  const nextStep = () => {
    // Logic for nextStep usually involves checking if sub-components have more sub-steps
    // But for simplicity, we'll keep it at the page level for now or use subStep
    setCurrentStep(prev => Math.min(prev + 1, totalSteps - 1));
    setSubStep(0);
  };
  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
    setSubStep(0);
  };

  return (
    <ExperienceContext.Provider value={{
      mode, setMode,
      audioEnabled, setAudioEnabled,
      ambientVolume, setAmbientVolume,
      interactionVolume, setInteractionVolume,
      presentationMode, setPresentationMode,
      currentStep, setCurrentStep,
      subStep, setSubStep,
      totalSteps, setTotalSteps,
      nextStep, prevStep
    }}>
      {children}
    </ExperienceContext.Provider>
  );
};
