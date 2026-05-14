import React from 'react';
import { TrendingUp, Search, UserPlus } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

export const RightSidebar = () => {
  const trends = [
    { tag: '#NextJS15', posts: '12.4k' },
    { tag: '#SupabaseFreeTier', posts: '8.1k' },
    { tag: '#NoCodeVsProCode', posts: '5.9k' },
    { tag: '#VercelShip', posts: '3.2k' },
  ];

  const suggestedUsers = [
    { id: 1, name: 'Cyber Punk', handle: 'ariver', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { id: 2, name: 'Dev Master', handle: 'esky', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
  ];

  return (
    <aside className="sticky top-0 h-screen w-72 p-6 space-y-8 hidden xl:block border-l border-white/10 bg-hype-sidebar-bg shrink-0">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
        <Input placeholder="Search trends..." className="pl-10 border-white/10 bg-white/5 focus:bg-white/10 rounded-full" />
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center justify-between">
          Trending Now
          <span className="text-blue-500 text-[10px] hover:underline cursor-pointer uppercase tracking-wider">See All</span>
        </h3>
        <div className="space-y-4">
          {trends.map((trend) => (
            <div key={trend.tag} className="group cursor-pointer">
              <p className="text-xs text-slate-500">{trend.tag}</p>
              <p className="text-sm font-semibold text-slate-200">{trend.posts} Hypes</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-widest text-[10px]">Leaderboard</h3>
        <div className="space-y-4">
          {suggestedUsers.map((user, idx) => (
            <div key={user.id} className="flex items-center gap-3 group">
              <span className="text-xs font-black text-slate-600 w-4">0{idx + 1}</span>
              <img src={user.image} alt={user.name} className="w-8 h-8 rounded-full bg-slate-700" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-xs truncate">{user.name}</p>
                <p className="text-[10px] text-blue-400">14,231 pts</p>
              </div>
              <div className={cn("w-2 h-2 rounded-full", idx === 0 ? "bg-green-500" : "bg-slate-700")}></div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-8 opacity-40">
        <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold mb-2">Hype27 v1.0.5</p>
        <p className="text-[9px] text-slate-700 leading-tight">Optimized for the modern web. Built with React & Supabase.</p>
      </div>
    </aside>
  );
};
