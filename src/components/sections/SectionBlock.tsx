import React from 'react';
import { useTheme } from '../../context/ThemeContext';

interface SectionBlockProps {
  children: React.ReactNode;
  className?: string;
  backgroundVariant?: 'primary' | 'secondary' | 'none';
}

const SectionBlock = ({
  children,
  className = '',
  backgroundVariant = 'none'
}: SectionBlockProps) => {
  const theme = useTheme() as any;
  const sectionSpacing = theme?.layout?.sectionSpacing || 'py-16';

  // Density can affect padding, but we'll keep it simple for now
  // We could adjust the spacing based on density, but for now we use the theme's sectionSpacing
  let bgClass = '';
  switch (backgroundVariant) {
    case 'primary':
      bgClass = 'bg-bg-primary';
      break;
    case 'secondary':
      bgClass = 'bg-bg-secondary/50';
      break;
    case 'none':
    default:
      bgClass = '';
  }

  return (
    <section className={`${sectionSpacing} ${bgClass} ${className}`}>
      <div className="max-w-6xl mx-auto px-4">
        {children}
      </div>
    </section>
  );
};

export default SectionBlock;