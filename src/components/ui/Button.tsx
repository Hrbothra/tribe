import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  asChild?: boolean;
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  asChild = false
}: ButtonProps) => {
  const BaseClass = asChild ? '' : 'inline-flex items-center justify-center gap-2';

  let variantClass = '';
  switch (variant) {
    case 'primary':
      variantClass = 'bg-accent text-text-primary hover:bg-accent/90';
      break;
    case 'secondary':
      variantClass = 'bg-bg-secondary/80 text-text-primary hover:bg-bg-secondary/90';
      break;
    case 'outline':
      variantClass = 'border border-accent/50 text-accent hover:bg-accent/10';
      break;
    default:
      variantClass = 'bg-accent text-text-primary hover:bg-accent/90';
  }

  let sizeClass = '';
  switch (size) {
    case 'sm':
      sizeClass = 'px-3 py-1.5 text-sm';
      break;
    case 'lg':
      sizeClass = 'px-5 py-2 text-lg';
      break;
    case 'md':
    default:
      sizeClass = 'px-4 py-2 text-base';
  }

  return (
    <button
      className={`${BaseClass} ${variantClass} ${sizeClass} rounded-md font-medium transition-all ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;