import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
        <input
          ref={ref}
          className={cn(
            'w-full bg-hype-dark-bg border border-hype-border rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none focus:border-hype-blue focus:ring-1 focus:ring-hype-blue/20 placeholder:text-gray-600',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);
