import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  width?: 'narrow' | 'medium' | 'full';
}

const Container = ({ children, className = '', width = 'full' }: ContainerProps) => {
  const widthClasses = {
    narrow: 'max-w-3xl',
    medium: 'max-w-5xl',
    full: 'max-w-7xl',
  };

  return (
    <div className={`mx-auto px-6 md:px-12 w-full ${widthClasses[width]} ${className}`}>
      {children}
    </div>
  );
};

export default Container;