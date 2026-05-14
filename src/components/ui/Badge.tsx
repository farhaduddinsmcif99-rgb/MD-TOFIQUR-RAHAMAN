import React from 'react';
import { cn } from '../../lib/utils';
import { Hash, Users, Zap, Trophy, MessageSquare } from 'lucide-react';

export const Badge = ({ label, icon: Icon, variant = 'blue' }: { label: string, icon: any, variant?: 'blue' | 'purple' | 'gold', key?: any }) => {
  const variants = {
    blue: 'bg-hype-blue/10 text-hype-blue border-hype-blue/20',
    purple: 'bg-hype-purple/10 text-hype-purple border-hype-purple/20',
    gold: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  };

  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider", variants[variant])}>
      <Icon size={12} />
      {label}
    </div>
  );
};

export const UserStats = ({ hypeScore, followers, following }: { hypeScore: number, followers: number, following: number }) => (
  <div className="flex gap-6 py-4">
    <div className="text-center">
      <p className="text-xl font-bold Outfit leading-none">{hypeScore}</p>
      <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Hype Score</p>
    </div>
    <div className="text-center">
      <p className="text-xl font-bold Outfit leading-none">{followers}</p>
      <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Followers</p>
    </div>
    <div className="text-center">
      <p className="text-xl font-bold Outfit leading-none">{following}</p>
      <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Following</p>
    </div>
  </div>
);
