import React from 'react';
import { motion } from 'framer-motion';

interface IndiaMapProps {
  activeRegions: string[];
  onRegionClick?: (region: string) => void;
  className?: string;
}

const IndiaMap = React.memo(({ activeRegions, onRegionClick, className = '' }: IndiaMapProps) => {
  // Detailed regional paths for India (representative set)
  const regions = [
    { 
      id: 'north', 
      name: 'North India',
      path: "M366.1 113.8c-2.3-4.5-5.6-8.5-9.6-11.7-4.1-3.2-8.9-5.4-14.1-6.5-5.2-1.1-10.6-1.1-15.8 0-5.2 1.1-10 3.3-14.1 6.5-4.1 3.2-7.4 7.2-9.6 11.7-2.3 4.5-3.5 9.4-3.5 14.4 0 5 1.2 10 3.5 14.4 2.3 4.5 5.6 8.5 9.6 11.7l15.8 12.6c5.2 4.1 11.6 6.3 18.2 6.3 6.6 0 13-2.2 18.2-6.3l15.8-12.6c4.1-3.2 7.4-7.2 9.6-11.7 2.3-4.5 3.5-9.4 3.5-14.4 0-5.1-1.2-10-3.5-14.4z",
      transform: "translate(-280, -50) scale(1.8)"
    },
    { 
      id: 'south', 
      name: 'South India',
      path: "M435.6 594.1c-14.4 46.5-38.3 89.1-69.8 125.1-16.7 19.1-34.9 36.8-54.6 53l-11.2 9.2-11.2-9.2c-19.7-16.2-37.9-33.9-54.6-53-31.5-36-55.4-78.6-69.8-125.1-13.3-43-18.7-87.7-16-132.3l.9-15h285.4l.9 15c2.7 44.6-2.7 89.3-16 132.3z",
      transform: "translate(-250, -400) scale(0.6)"
    },
    { 
      id: 'east', 
      name: 'East India',
      path: "M790.6 350.1l-15.8-3.3c-23.7-4.9-48.1-6.1-72.3-3.6l-18.4 1.9-8.4-16.6c-11.1-22-26.6-41.5-45.7-57.5l-14.8-12.4 4.8-18.7c6.2-24.2 8.6-49.2 7.1-74.2l-1.1-18.6h-37.4l-1.1 18.6c-1.5 25-1 50 7.1 74.2l4.8 18.7-14.8 12.4c-19.1 16-34.6 35.5-45.7 57.5l-8.4 16.6-18.4-1.9c-24.2-2.5-48.6-1.3-72.3 3.6l-15.8 3.3 10.4 12.1c16.2 18.9 35.8 34.6 58.1 46.5l17.2 9.2 1.4 19.4c1.9 25 7.6 49.5 16.8 72.8l7.1 17.8 15.6-11.6c20.3-15.1 43.6-25.7 68.3-31.2l19.1-4.2 19.1 4.2c24.7 5.5 48 16.1 68.3 31.2l15.6 11.6 7.1-17.8c9.2-23.3 14.9-47.8 16.8-72.8l1.4-19.4 17.2-9.2c22.3-11.9 41.9-27.6 58.1-46.5l10.4-12.1z",
      transform: "translate(-450, -150) scale(0.7)"
    },
    { 
      id: 'west', 
      name: 'West India',
      path: "M200 400 L350 350 L400 450 L350 600 L200 650 L150 500 Z",
      transform: "translate(-50, -100) scale(0.8)"
    },
    { 
      id: 'central', 
      name: 'Central India',
      path: "M400 300 L550 350 L600 500 L500 600 L350 550 L300 400 Z",
      transform: "translate(-100, -100) scale(0.9)"
    }
  ];

  // Kept as a reference for future geographic detail while the current map
  // uses the reviewed five-region representation below.
  void regions;

  // More accurate and detailed paths for the 5 key regions
  const mapData = [
    { id: 'north', name: 'Jammu & Kashmir', d: "M48,5 L58,5 L65,15 L60,25 L50,30 L40,22 L42,10 Z" },
    { id: 'west', name: 'Rajasthan/Gujarat', d: "M15,35 L35,35 L45,45 L40,65 L25,70 L15,55 Z" },
    { id: 'central', name: 'Madhya Pradesh', d: "M40,40 L65,40 L70,60 L50,70 L35,55 Z" },
    { id: 'east', name: 'Jharkhand/Bengal', d: "M70,45 L90,45 L95,65 L75,75 L65,60 Z" },
    { id: 'south', name: 'Nilgiris/Tamil Nadu', d: "M45,75 L65,75 L60,95 L50,98 L40,92 Z" },
  ];

  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <filter id="mapGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          
          <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.01)" />
          </linearGradient>
        </defs>
        
        {/* India Map Boundary (Background) */}
        <path 
          d="M50,2 L60,5 L70,10 L75,20 L72,30 L85,35 L95,35 L98,50 L85,60 L80,75 L65,85 L55,98 L45,98 L35,85 L38,70 L25,75 L10,65 L5,50 L15,35 L25,30 L35,20 L40,10 Z" 
          fill="rgba(255,255,255,0.02)" 
          stroke="rgba(255,255,255,0.05)" 
          strokeWidth="0.5"
        />

        {/* Detailed Regional Areas */}
        {mapData.map((region) => {
          const isActive = activeRegions.includes(region.id);
          return (
            <motion.path
              key={region.id}
              d={region.d}
              initial={{ fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.1)' }}
              animate={{
                fill: isActive ? 'var(--color-accent)' : 'url(#mapGradient)',
                stroke: isActive ? 'var(--color-accent-glow)' : 'rgba(255,255,255,0.1)',
                opacity: isActive ? 1 : 0.6,
                scale: isActive ? 1.05 : 1,
              }}
              whileHover={{ 
                fill: isActive ? 'var(--color-accent)' : 'rgba(255,255,255,0.15)',
                stroke: 'rgba(255,255,255,0.3)',
                scale: isActive ? 1.05 : 1.02,
                opacity: 1
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={() => onRegionClick?.(region.id)}
              style={{ 
                filter: isActive ? 'url(#mapGlow)' : 'none', 
                cursor: 'pointer',
                transformOrigin: 'center'
              }}
              strokeWidth="0.3"
            />
          );
        })}
        
        {/* State/Region Labels (Visible on Active) */}
        {mapData.map((region) => (
          activeRegions.includes(region.id) && (
            <motion.text
              key={`label-${region.id}`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              x="50"
              y="10"
              textAnchor="middle"
              fill="var(--color-accent)"
              fontSize="4"
              className="font-bold uppercase tracking-[0.2em] pointer-events-none"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {region.name}
            </motion.text>
          )
        ))}
      </svg>
    </div>
  );
});

export default IndiaMap;
