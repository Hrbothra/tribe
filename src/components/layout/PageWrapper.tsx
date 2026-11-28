import React from 'react';
import { motion } from 'framer-motion';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const PageWrapper = ({ children, className = '' }: PageWrapperProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className={`relative min-h-screen ${className}`}
    >
      {/* 
        Simplified Transition Overlay
      */}
      <motion.div
        initial={{ scale: 1.2, opacity: 1 }}
        animate={{ scale: 0, opacity: 0 }}
        exit={{ scale: 1.2, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.83, 0, 0.17, 1] }}
        className="fixed inset-0 z-[100] bg-bg-base flex items-center justify-center pointer-events-none"
      >
         <div className="w-24 h-24 border-2 border-accent/20 border-t-accent rounded-full animate-spin"></div>
      </motion.div>
      
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default PageWrapper;