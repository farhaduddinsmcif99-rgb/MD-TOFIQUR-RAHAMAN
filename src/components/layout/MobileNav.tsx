import React from 'react';
import { Home, Search, MessageCircle, Bell, User } from 'lucide-react';
import { cn } from '../../lib/utils';

export const MobileNav = ({ currentView, onViewChange }: { currentView: string, onViewChange: (view: any) => void }) => {
  const items = [
    { icon: Home, label: 'Home', id: 'feed' },
    { icon: Search, label: 'Explore', id: 'explore' },
    { icon: MessageCircle, label: 'Messages', id: 'messages' },
    { icon: Bell, label: 'Alerts', id: 'notifications' },
    { icon: User, label: 'Profile', id: 'profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-hype-dark-bg/80 backdrop-blur-lg border-t border-hype-border flex lg:hidden items-center justify-around p-2">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onViewChange(item.id)}
          className={cn(
            "flex flex-col items-center p-3 rounded-xl transition-all",
            item.id === currentView ? "text-hype-blue bg-hype-blue/10" : "text-gray-500"
          )}
        >
          <item.icon size={24} />
        </button>
      ))}
    </nav>
  );
};
