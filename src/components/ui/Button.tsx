import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const variants = {
      primary: 'bg-blue-600 text-white hover:bg-blue-500 font-bold neon-glow-blue',
      secondary: 'bg-purple-600 text-white hover:bg-purple-500 font-bold',
      outline: 'border border-hype-border bg-hype-card hover:bg-hype-blue/10 text-hype-text',
      ghost: 'bg-transparent hover:bg-hype-card text-hype-text-muted hover:text-hype-text',
      danger: 'bg-red-500/10 text-red-500 border border-red-500/50 hover:bg-red-500 hover:text-white',
    };

    const sizes = {
      sm: 'px-4 py-1.5 text-xs',
      md: 'px-6 py-2 text-sm',
      lg: 'px-8 py-3 text-base',
      icon: 'p-2 rounded-full',
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={cn(
          'inline-flex items-center justify-center rounded-full transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        ) : null}
        {children}
      </button>
    );
  }
);
