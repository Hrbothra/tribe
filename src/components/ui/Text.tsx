import React from 'react';

interface TextProps {
  children: React.ReactNode;
  as?: 'p' | 'span' | 'div';
  className?: string;
  variant?: 'body' | 'caption' | 'label';
}

const Text = ({
  children,
  as: Component = 'p',
  className = '',
  variant = 'body'
}: TextProps) => {
  let textClass = 'text-text-secondary leading-relaxed break-words';

  switch (variant) {
    case 'body':
      textClass = 'text-text-primary leading-relaxed break-words';
      break;
    case 'caption':
      textClass = 'text-text-secondary/80 text-sm leading-normal break-words';
      break;
    case 'label':
      textClass = 'text-text-secondary/60 text-xs font-medium tracking-widest uppercase';
      break;
    default:
      textClass = 'text-text-primary leading-relaxed break-words';
  }

  return (
    <Component className={`${textClass} ${className}`}>
      {children}
    </Component>
  );
};

export default Text;