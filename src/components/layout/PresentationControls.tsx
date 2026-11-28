import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useExperience } from '../../context/ExperienceContext';
import { ChevronLeft, ChevronRight, X, Play, Pause } from 'lucide-react';

const PresentationControls: React.FC = () => {
  const { 
    presentationMode, setPresentationMode, 
    currentStep, setCurrentStep,
    subStep, setSubStep,
    totalSteps 
  } = useExperience();

  const [autoPlay, setAutoPlay] = useState(false);

  const handleNext = () => {
    if (subStep < 2) {
      setSubStep(subStep + 1);
    } else {
      if (currentStep < totalSteps - 1) {
        setCurrentStep(currentStep + 1);
        setSubStep(0);
      } else {
        setAutoPlay(false);
      }
    }
  };

  const handlePrev = () => {
    if (subStep > 0) {
      setSubStep(subStep - 1);
    } else {
      setCurrentStep(Math.max(currentStep - 1, 0));
      setSubStep(2);
    }
  };

  useEffect(() => {
    let timer: any;
    if (autoPlay && presentationMode) {
      timer = window.setInterval(handleNext, 8000);
    }
    return () => window.clearInterval(timer);
  }, [autoPlay, presentationMode, currentStep, subStep]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!presentationMode) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        setPresentationMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [presentationMode, currentStep, subStep, totalSteps]);

  if (!presentationMode) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] p-6 md:p-12 pointer-events-none">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {/* Cinematic Progress Bar */}
        <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden backdrop-blur-3xl">
          <motion.div 
            className="h-full bg-accent shadow-[0_0_20px_rgba(var(--color-accent),0.6)]" 
            initial={{ width: 0 }} 
            animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }} 
            transition={{ type: 'spring', stiffness: 40, damping: 15 }} 
          />
        </div>

        <div className="flex items-center justify-between pointer-events-auto">
          {/* Main Navigation Pod */}
          <div className="flex items-center gap-4 bg-black/80 backdrop-blur-3xl px-8 py-4 rounded-[2rem] border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)]">
            <button 
              onClick={handlePrev} 
              disabled={currentStep === 0 && subStep === 0} 
              className={`p-3 rounded-full transition-all duration-500 ${currentStep === 0 && subStep === 0 ? 'text-white/10' : 'text-white hover:text-accent hover:bg-accent/10'}`}
            >
              <ChevronLeft size={28} />
            </button>
            
            <div className="flex items-center gap-6 px-6 border-x border-white/5">
              <div className="flex flex-col items-center">
                <span className="text-accent font-black tabular-nums text-2xl leading-none tracking-tighter">{currentStep + 1}</span>
                <span className="text-white/20 text-[7px] uppercase tracking-[0.4em] mt-2 font-black">Archive</span>
              </div>
              
              <div className="flex gap-2">
                {[0, 1, 2].map(i => (
                  <motion.div 
                    key={i} 
                    animate={{ 
                      scale: subStep === i ? 1.5 : 1,
                      backgroundColor: subStep >= i ? 'var(--color-accent)' : 'rgba(255,255,255,0.1)'
                    }}
                    className="w-2 h-2 rounded-full transition-all duration-500"
                  />
                ))}
              </div>
              
              <div className="flex flex-col items-end min-w-[80px]">
                <span className="text-white/60 text-[10px] uppercase tracking-[0.2em] font-black">{autoPlay ? 'AUTO-SYNC' : 'MANUAL'}</span>
                <span className="text-white/20 text-[7px] uppercase tracking-[0.1em] mt-1">Transmission</span>
              </div>
            </div>

            <button 
              onClick={handleNext} 
              disabled={currentStep === totalSteps - 1 && subStep === 2} 
              className={`p-3 rounded-full transition-all duration-500 ${currentStep === totalSteps - 1 && subStep === 2 ? 'text-white/10' : 'text-white hover:text-accent hover:bg-accent/10'}`}
            >
              <ChevronRight size={28} />
            </button>
          </div>

          {/* Action Pod */}
          <div className="flex items-center gap-4">
             <button 
                onClick={() => setAutoPlay(!autoPlay)} 
                className={`w-16 h-16 rounded-full border backdrop-blur-3xl transition-all duration-700 shadow-2xl flex items-center justify-center ${autoPlay ? 'bg-accent border-accent text-bg-base scale-110' : 'bg-black/60 border-white/10 text-white hover:bg-white/5'}`}
             >
                {autoPlay ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
             </button>
             <button 
                onClick={() => setPresentationMode(false)} 
                className="w-16 h-16 bg-black/60 backdrop-blur-3xl rounded-full border border-white/10 text-white/40 hover:text-red-500 hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-700 shadow-2xl flex items-center justify-center"
             >
                <X size={24} />
             </button>
          </div>
        </div>
      </div>
      <div className="fixed inset-0 -z-10 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-transparent" />
    </div>
  );
};

export default PresentationControls;
