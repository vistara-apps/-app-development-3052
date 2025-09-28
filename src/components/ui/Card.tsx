import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'withImage';
}

const Card: React.FC<CardProps> = ({ children, className, variant = 'default' }) => {
  const baseClasses = 'bg-dark-surface border border-dark-border rounded-xl transition-all duration-300';
  
  const variants = {
    default: '',
    withImage: 'overflow-hidden'
  };

  return (
    <div className={clsx(baseClasses, variants[variant], className)}>
      {children}
    </div>
  );
};

export default Card;