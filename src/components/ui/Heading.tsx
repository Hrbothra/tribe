import React from 'react';

interface HeadingProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  className?: string;
}

const Heading = ({
  children,
  as: Component = 'h2',
  className = ''
}: HeadingProps) => {
  return (
    <Component className={`text-text-primary font-heading ${className}`}>
      {children}
    </Component>
  );
};

export default Heading;