import React from 'react';
import { clsx } from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: 'default' | 'withLabel';
}

const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  variant = 'default', 
  className, 
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors';

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-dark-text">
          {label}
        </label>
      )}
      <input
        className={clsx(
          baseClasses,
          error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;