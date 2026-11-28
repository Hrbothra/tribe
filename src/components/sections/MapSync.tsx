import { useEffect, useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperience } from '../../context/ExperienceContext';
import { X, Info } from 'lucide-react';
import IndiaMap from '../ui/IndiaMap';
import { Image } from '../ui/Image';

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  regionId: string;
  image?: { url_high: string };
}

interface MapSyncProps {
  events: TimelineEvent[];
  activeEventId: string;
  onEventSelect: (id: string) => void;
}

const MapSync = ({ events, activeEventId, onEventSelect }: MapSyncProps) => {
  const { presentationMode } = useExperience();
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);
  
  const activeEvent = useMemo(() => events.find(e => e.id === activeEventId), [events, activeEventId]);
  const activeIndex = events.findIndex(e => e.id === activeEventId);

  useEffect(() => {
    if (!presentationMode) return;
    const timer = window.setInterval(() => {
      const nextIdx = (activeIndex + 1) % events.length;
      onEventSelect(events[nextIdx].id);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [presentationMode, activeIndex, events, onEventSelect]);

  useEffect(() => {
    if (presentationMode) return;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const timelineItems = containerRef.current.querySelectorAll('.timeline-item');
      let closestId = activeEventId;
      let minDistance = Infinity;
      const viewportCenter = window.innerHeight / 2;
      timelineItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const distance = Math.abs(viewportCenter - itemCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestId = item.getAttribute('data-id') || activeEventId;
        }
      });
      if (closestId !== activeEventId) onEventSelect(closestId);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeEventId, onEventSelect, presentationMode]);

  return (
    <div ref={containerRef} className="flex flex-col lg:flex-row gap-20 items-center justify-center w-full max-w-6xl mx-auto">
      {/* Timeline Side */}
      <div className="w-full lg:w-1/2 relative py-[10vh]">
        <div className="absolute left-8 md:left-12 top-0 bottom-0 w-[1px] bg-white/5" />
        <div className="space-y-[15vh]">
          {events.map((event) => {
            const isActive = activeEventId === event.id;
            return (
              <div 
                key={event.id} data-id={event.id} 
                className="timeline-item relative flex items-start pl-20 md:pl-32 group cursor-pointer" 
                onClick={() => setSelectedEvent(event)}
              >
                <motion.div 
                  className="absolute left-[31px] md:left-[47px] top-4 w-3 h-3 rounded-full -translate-x-1/2 bg-bg-base border border-white/20 z-10" 
                  animate={{ borderColor: isActive ? 'var(--color-accent)' : 'rgba(255,255,255,0.1)', scale: isActive ? 2 : 1, backgroundColor: isActive ? 'var(--color-accent)' : 'var(--color-bg-base)' }} 
                />
                <motion.div animate={{ opacity: isActive ? 1 : 0.3, x: isActive ? 10 : 0 }} transition={{ duration: 0.6 }} className="w-full">
                  <span className={`block text-[10px] tracking-[0.4em] uppercase font-black mb-3 ${isActive ? 'text-accent' : 'text-white/10'}`}>{event.year}</span>
                  <h4 className="text-2xl md:text-3xl font-black text-text-highlight mb-4 tracking-tight leading-none" style={{ fontFamily: 'var(--font-heading)' }}>{event.title}</h4>
                  <div className={`flex items-center gap-3 transition-colors ${isActive ? 'text-accent/100' : 'text-accent/20 group-hover:text-accent/50'}`}>
                    <Info size={14} />
                    <span className="text-[9px] uppercase tracking-[0.2em] font-black">Open Archive</span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Side */}
      <div className="w-full lg:w-1/2 h-[60vh] sticky top-[20vh] rounded-[3rem] overflow-hidden bg-bg-section/20 border border-white/5 backdrop-blur-3xl flex flex-col items-center justify-center p-12 shadow-2xl">
        <IndiaMap activeRegions={activeEvent ? [activeEvent.regionId] : []} className="max-w-[80%]" />
        
        <AnimatePresence>
          {selectedEvent && (
            <motion.div 
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }} animate={{ opacity: 1, backdropFilter: 'blur(20px)' }} exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              className="absolute inset-0 z-50 bg-bg-base/80 flex items-center justify-center p-12"
              onClick={() => setSelectedEvent(null)}
            >
               <motion.div 
                 initial={{ scale: 0.95, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 30 }}
                 className="max-w-md w-full text-center flex flex-col items-center"
                 onClick={e => e.stopPropagation()}
               >
                  <button onClick={() => setSelectedEvent(null)} className="mb-12 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all"><X size={24} /></button>
                  <span className="text-accent text-xs tracking-[0.5em] font-black mb-6 border-b border-accent/20 pb-2">{selectedEvent.year}</span>
                  <h3 className="text-4xl md:text-5xl font-black text-text-highlight mb-8 tracking-tighter leading-none" style={{ fontFamily: 'var(--font-heading)' }}>{selectedEvent.title}</h3>
                  <p className="text-lg text-text-secondary leading-relaxed font-light mb-10 break-words max-w-prose">{selectedEvent.description}</p>
                  {selectedEvent.image && (
                    <div className="w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                      <Image src={selectedEvent.image.url_high} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt={selectedEvent.title} />
                    </div>
                  )}
               </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MapSync;
