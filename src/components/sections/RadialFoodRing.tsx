import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperience } from '../../context/ExperienceContext';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  image: string;
}

interface RadialFoodRingProps {
  items: FoodItem[];
}

const RadialFoodRing = React.memo(({ items }: RadialFoodRingProps) => {
  const { presentationMode } = useExperience();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const totalItems = items.length;
  const radius = 150;
  const innerRadius = 80;
  const centerX = 200;
  const centerY = 200;

  // Automated spotlight for Presentation Mode
  useEffect(() => {
    if (!presentationMode) return;
    
    let index = 0;
    setActiveIndex(0);
    
    const interval = setInterval(() => {
      index = (index + 1) % totalItems;
      setActiveIndex(index);
    }, 4000);

    return () => clearInterval(interval);
  }, [presentationMode, totalItems]);

  const getArcPath = (startAngle: number, endAngle: number, r: number, ir: number) => {
    const x1 = centerX + r * Math.cos((startAngle * Math.PI) / 180);
    const y1 = centerY + r * Math.sin((startAngle * Math.PI) / 180);
    const x2 = centerX + r * Math.cos((endAngle * Math.PI) / 180);
    const y2 = centerY + r * Math.sin((endAngle * Math.PI) / 180);
    const x3 = centerX + ir * Math.cos((endAngle * Math.PI) / 180);
    const y3 = centerY + ir * Math.sin((endAngle * Math.PI) / 180);
    const x4 = centerX + ir * Math.cos((startAngle * Math.PI) / 180);
    const y4 = centerY + ir * Math.sin((startAngle * Math.PI) / 180);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${ir} ${ir} 0 0 0 ${x4} ${y4} Z`;
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto flex flex-col items-center scale-75 md:scale-100">
      <div className="relative w-[400px] h-[400px]">
        <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl overflow-visible">
          <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="4 4" className="opacity-20 animate-[spin_20s_linear_infinite]" />

          {items.map((item, index) => {
            const angleStep = 360 / totalItems;
            const startAngle = index * angleStep;
            const endAngle = (index + 1) * angleStep;
            const midAngle = (startAngle + endAngle) / 2;
            const isActive = activeIndex === index;
            const isAnyActive = activeIndex !== null;
            const offset = isActive ? 15 : 0;
            const offsetX = offset * Math.cos((midAngle * Math.PI) / 180);
            const offsetY = offset * Math.sin((midAngle * Math.PI) / 180);

            return (
              <g 
                key={item.id}
                onMouseEnter={() => !presentationMode && setActiveIndex(index)}
                onMouseLeave={() => !presentationMode && setActiveIndex(null)}
                onClick={() => !presentationMode && setActiveIndex(index)}
                className="cursor-pointer group"
                style={{ zIndex: isActive ? 10 : 1 }}
              >
                <defs>
                   <clipPath id={`clip-${item.id}`}>
                      <path d={getArcPath(startAngle, endAngle, radius, innerRadius)} />
                   </clipPath>
                </defs>
                <motion.g animate={{ x: offsetX, y: offsetY }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}>
                  <path d={getArcPath(startAngle, endAngle, radius + 2, innerRadius - 2)} fill="transparent" stroke={isActive ? 'var(--color-accent)' : 'transparent'} strokeWidth="2" className="transition-all duration-500 opacity-50" />
                  <g clipPath={`url(#clip-${item.id})`}>
                    <image href={item.image} width="400" height="400" x="0" y="0" preserveAspectRatio="xMidYMid slice" style={{ transformOrigin: `${centerX}px ${centerY}px`, transition: 'all 0.5s ease', transform: isActive ? 'scale(1.05)' : 'scale(1)', opacity: isAnyActive ? (isActive ? 1 : 0.4) : 0.8, filter: isActive ? 'grayscale(0)' : 'grayscale(60%)' }} />
                  </g>
                  <path d={getArcPath(startAngle, endAngle, radius, innerRadius)} fill="transparent" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" className="group-hover:stroke-accent/60 transition-colors duration-300" />
                </motion.g>
              </g>
            );
          })}

          <circle cx="200" cy="200" r="75" fill="var(--color-bg-base)" stroke="var(--color-accent)" strokeWidth="2" className="shadow-[0_0_30px_rgba(var(--color-accent),0.15)]" />
          <foreignObject x="135" y="135" width="130" height="130">
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-2 rounded-full overflow-hidden">
              <AnimatePresence mode="wait">
                {activeIndex !== null ? (
                  <motion.div key={items[activeIndex].id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}>
                    <h6 className="text-accent text-[10px] uppercase tracking-[0.2em] font-bold mb-1">Cuisine</h6>
                    <p className="text-text-highlight font-bold text-sm leading-tight px-1" style={{ fontFamily: 'var(--font-heading)' }}>{items[activeIndex].name}</p>
                  </motion.div>
                ) : (
                  <motion.div key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    <p className="text-text-secondary text-[10px] uppercase tracking-widest font-medium">Explore<br/>Traditions</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </foreignObject>
        </svg>
      </div>

      <div className="h-24 mt-8 text-center max-w-sm px-6">
        <AnimatePresence mode="wait">
          {activeIndex !== null && (
            <motion.div key={items[activeIndex].id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: 0.2 }}>
              <p className="text-text-secondary text-sm leading-relaxed italic">"{items[activeIndex].description}"</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});

export default RadialFoodRing;
