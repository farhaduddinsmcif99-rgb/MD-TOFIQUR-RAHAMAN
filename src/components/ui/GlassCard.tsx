import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  children?: React.ReactNode;
  className?: string;
  key?: any;
}

export const GlassCard = ({ className, children, hover = false, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md transition-all duration-300 relative overflow-hidden',
        hover && 'hover:border-blue-500/50 hover:bg-white/10 hover:translate-y-[-2px]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
