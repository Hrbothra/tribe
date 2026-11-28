import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { TribeData } from '../../hooks/useTribes';
import IndiaMap from '../ui/IndiaMap';
import { Image } from '../ui/Image';
import { historicalTimeline } from '../../data/historicalTimeline';
import type { TimelineState } from '../../data/historicalTimeline';

interface ExploreMapProps {
  tribes: TribeData[];
}

const ExploreMap = ({ tribes }: ExploreMapProps) => {
  const [activeTimelineIndex, setActiveTimelineIndex] = useState<number>(historicalTimeline.length - 1);

  const currentState: TimelineState = historicalTimeline[activeTimelineIndex];

  const activeTribes = tribes.filter(t => {
    const tRegion = t.region.toLowerCase();
    return currentState.activeRegions.some(regId => {
      if (regId === 'east' && (tRegion.includes('odisha') || tRegion.includes('jharkhand') || tRegion.includes('west bengal'))) return true;
      if (regId === 'north' && (tRegion.includes('jammu') || tRegion.includes('himachal'))) return true;
      if (regId === 'central' && (tRegion.includes('madhya') || tRegion.includes('chhattisgarh'))) return true;
      if (regId === 'south' && (tRegion.includes('tamil') || tRegion.includes('kerala') || tRegion.includes('karnataka'))) return true;
      if (regId === 'west' && (tRegion.includes('rajasthan') || tRegion.includes('gujarat'))) return true;
      return false;
    });
  });

  return (
    <div className="flex flex-col gap-12 mt-12 w-full max-w-7xl mx-auto">
      {/* Historical Era Scrubber */}
      <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5 backdrop-blur-2xl shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-10">
          <div className="flex flex-col gap-2">
            <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-black italic">Temporal Navigation</span>
            <div className="flex items-center gap-6">
               <span className="text-text-highlight font-black text-6xl tabular-nums leading-none tracking-tighter">
                  {Math.abs(currentState.year)}
               </span>
               <span className="text-accent text-xl font-bold italic">{currentState.year < 0 ? 'BCE' : 'AD'}</span>
            </div>
          </div>
          
          <div className="flex-1 max-w-xl">
             <p className="text-white/20 text-[10px] uppercase tracking-widest font-black mb-2">Chronicle Record</p>
             <h4 className="text-2xl font-bold text-white tracking-tight mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{currentState.label}</h4>
             <p className="text-text-secondary text-sm leading-relaxed italic border-l-2 border-accent/30 pl-4">{currentState.explanation}</p>
          </div>
        </div>

        <div className="relative h-12 flex items-center px-2">
           {/* Tick marks */}
           <div className="absolute inset-x-0 h-full flex justify-between items-center px-4 pointer-events-none opacity-20">
              {historicalTimeline.map((_, i) => (
                <div key={i} className={`w-[1px] h-3 bg-white transition-all ${activeTimelineIndex === i ? 'h-6 bg-accent' : ''}`} />
              ))}
           </div>
           <input 
            type="range" 
            min="0" 
            max={historicalTimeline.length - 1} 
            step="1"
            value={activeTimelineIndex} 
            onChange={(e) => setActiveTimelineIndex(parseInt(e.target.value))}
            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-accent relative z-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Map Panel */}
        <div className="lg:col-span-7 relative aspect-square flex items-center justify-center p-8 bg-white/[0.02] rounded-[3.5rem] border border-white/5 backdrop-blur-sm">
          <div className="absolute inset-0 bg-accent/5 blur-[120px] rounded-full" />
          <IndiaMap activeRegions={currentState.activeRegions} className="w-full h-full max-w-[90%] drop-shadow-[0_0_50px_rgba(var(--color-accent),0.3)]" />
        </div>

        {/* List Panel */}
        <div className="lg:col-span-5 flex flex-col bg-white/[0.01] p-10 rounded-[3.5rem] border border-white/5 h-[700px]">
          <div className="mb-10">
            <h3 className="text-4xl font-black text-text-highlight tracking-tighter mb-3 leading-none" style={{ fontFamily: 'var(--font-heading)' }}>
              ACTIVE <span className="text-accent italic">DOMAIN</span>
            </h3>
            <p className="text-text-secondary text-xs font-bold uppercase tracking-[0.3em] opacity-40">Witnessed Cultures: {activeTribes.length}</p>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar space-y-5">
            <AnimatePresence mode="popLayout">
              {activeTribes.length > 0 ? activeTribes.map(tribe => (
                <motion.div
                  key={tribe.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Link to={`/tribe/${tribe.slug}`} className="flex items-center gap-6 bg-white/5 p-6 rounded-[2.5rem] border border-white/5 hover:border-accent/40 hover:bg-accent/[0.02] transition-all duration-700 group">
                    <div className="w-24 h-24 rounded-3xl overflow-hidden flex-shrink-0 border border-white/10 group-hover:border-accent/20 transition-all shadow-xl">
                      <Image src={tribe.hero_image ? tribe.hero_image.url_high : ''} alt={tribe.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                         <h4 className="text-2xl font-black text-white tracking-tight leading-none truncate group-hover:text-accent transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>{tribe.name.toUpperCase()}</h4>
                         <span className="text-[8px] font-black bg-accent text-bg-base px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-all">VIEW</span>
                      </div>
                      <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed opacity-60 font-medium italic mb-4">{tribe.short_description}</p>
                      <div className="flex flex-wrap gap-2">
                        {tribe.tags.split(',').slice(0, 3).map(tag => (
                          <span key={tag} className="text-[8px] uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/30 group-hover:text-accent/60 group-hover:border-accent/10 transition-all">{tag.trim()}</span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )) : (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center p-12 opacity-30 border-2 border-dashed border-white/10 rounded-[3rem]"
                >
                  <div className="w-20 h-20 border-2 border-white/10 rounded-full flex items-center justify-center mb-6">
                     <div className="w-2 h-2 bg-white/20 rounded-full animate-ping" />
                  </div>
                  <p className="text-text-secondary text-sm italic font-black uppercase tracking-[0.3em]">Temporal Void <br/> No Records Found</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreMap;
