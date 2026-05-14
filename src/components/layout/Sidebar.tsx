import React from 'react';
import { Search, Home, Hash, MessageCircle, Bell, User, PlusCircle, Settings, LogOut, TrendingUp, Users, Moon, Sun } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../lib/utils';

export const Sidebar = ({ currentView, onViewChange }: { currentView: string, onViewChange: (view: any) => void }) => {
  const { profile, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const navItems = [
    { icon: Home, label: 'Home', id: 'feed' },
    { icon: MessageCircle, label: 'Messages', id: 'messages' },
    { icon: Bell, label: 'Notifications', id: 'notifications' },
    { icon: Users, label: 'Communities', id: 'communities' },
    { icon: User, label: 'Profile', id: 'profile' },
  ];

  return (
    <aside className="sticky top-0 h-screen w-64 p-4 border-r border-white/10 bg-hype-sidebar-bg flex flex-col hidden lg:flex">
      <div className="flex items-center gap-2 px-2 mb-8 cursor-pointer" onClick={() => onViewChange('feed')}>
        <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-lg neon-glow-blue">
          H
        </div>
        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 Outfit">Hype27</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group text-sm font-medium",
              item.id === currentView 
                ? "bg-white/5 text-blue-400" 
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={18} className={cn("transition-transform group-hover:scale-110", item.id === currentView ? "text-blue-400" : "text-slate-400")} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-8 mb-4">
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 mb-2">Communities</p>
        <div className="space-y-1 px-1">
           <div className="flex items-center gap-3 px-3 py-2 hover:bg-white/5 cursor-pointer rounded-lg group">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-bold border border-orange-500/30 group-hover:border-orange-500">🔥</div>
              <div className="text-sm font-medium">Trending Tech</div>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 hover:bg-white/5 cursor-pointer rounded-lg group">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold border border-indigo-500/30 group-hover:border-indigo-500">🎮</div>
              <div className="text-sm font-medium">Gaming Lounge</div>
            </div>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-white/10">
        {profile && (
          <div className="flex items-center gap-3 p-2 rounded-xl mb-4 bg-black/20">
            <div className="relative">
              <img 
                src={profile.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.uid}`} 
                alt={profile.displayName} 
                className="w-10 h-10 rounded-full border-2 border-black"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-hype-sidebar-bg rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate text-slate-100">{profile.displayName}</p>
              <p className="text-[10px] text-slate-500 uppercase font-semibold">Hype: <span className="text-blue-400">{profile.hypeScore}</span></p>
            </div>
          </div>
        )}
        
        <Button variant="ghost" size="sm" className="w-full justify-start gap-3 text-slate-500 hover:text-white mb-1" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </Button>
        
        <Button variant="ghost" size="sm" className="w-full justify-start gap-3 text-slate-500 hover:text-white" onClick={logout}>
          <LogOut size={16} />
          Sign Out
        </Button>
      </div>
    </aside>
  );
};
