import React, { useMemo, useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { RightSidebar } from './components/layout/RightSidebar';
import { MobileNav } from './components/layout/MobileNav';
import { Feed } from './components/feed/Feed';
import { AuthModal } from './components/auth/AuthModal';
import { Communities } from './components/rooms/Communities';
import { ChatList } from './components/messaging/ChatList';
import { ChatWindow } from './components/messaging/ChatWindow';
import { Profile } from './components/profile/Profile';
import { supabase } from './lib/supabase';
import { useAuth, AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Loader2, MessageCircle } from 'lucide-react';
import { cn } from './lib/utils';
import { handleSupabaseError, OperationType } from './lib/supabaseErrorHandlers';

const AppContent = () => {
  const { user, profile, loading } = useAuth();
  const [currentView, setCurrentView] = useState<'feed' | 'explore' | 'notifications' | 'messages' | 'communities' | 'profile'>('feed');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  const updateMood = async (newMood: string) => {
    if (!profile) return;
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ mood: newMood })
        .eq('uid', profile.uid);
      
      if (error) throw error;
    } catch (error) {
      handleSupabaseError(error, OperationType.UPDATE, 'profiles');
    }
  };

  if (loading) {
// ... existing loader code ...
    return (
      <div className="h-screen w-full flex items-center justify-center bg-hype-dark-bg transition-colors duration-300">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-hype-blue flex items-center justify-center neon-border animate-pulse">
            <span className="text-black font-bold text-3xl">H</span>
          </div>
          <Loader2 className="animate-spin text-hype-blue" size={24} />
        </div>
      </div>
    );
  }

  const renderView = () => {
    switch (currentView) {
      case 'feed':
        return (
          <>
            <div className="sticky top-0 z-30 glass p-4 mb-4 flex justify-between items-center">
              <h2 className="text-xl font-bold Outfit">Home Feed</h2>
              {profile?.mood && <span className="text-sm glass px-3 py-1 rounded-full">{profile.mood}</span>}
            </div>
            <div className="px-4">
              <Feed />
            </div>
          </>
        );
      case 'communities':
        return (
          <div className="p-6">
            <Communities />
          </div>
        );
      case 'profile':
        return <Profile />;
      case 'messages':
        return (
          <div className="flex h-[calc(100vh-1px)]">
            <div className="w-80 border-r border-hype-border">
              <ChatList onSelectChat={setSelectedChatId} selectedChatId={selectedChatId || undefined} />
            </div>
            <div className="flex-1">
              {selectedChatId ? (
                <ChatWindow chatId={selectedChatId} />
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-hype-dark-bg/40">
                  <div className="w-16 h-16 rounded-full glass flex items-center justify-center mb-4">
                    <MessageCircle className="text-hype-blue" size={32} />
                  </div>
                  <h3 className="text-xl font-bold Outfit mb-2">Select a chat</h3>
                  <p className="text-gray-500 max-w-xs">Pick an existing conversation or start a new hype with your friends.</p>
                </div>
              )}
            </div>
          </div>
        );
      default:
        return (
          <div className="p-20 text-center">
            <h2 className="text-2xl font-bold Outfit mb-2">Coming Soon</h2>
            <p className="text-gray-500">This feature is currently under active development. Stay hyped!</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-hype-dark-bg text-hype-text flex justify-center selection:bg-blue-600/30 selection:text-white relative overflow-hidden transition-colors duration-300">
      {/* Ambient Glows */}
      <div className="ambient-blue"></div>
      <div className="ambient-purple"></div>

      {user ? (
        <div className="w-full max-w-7xl flex relative z-10">
          <Sidebar currentView={currentView} onViewChange={setCurrentView} />
          
          <main className={cn(
            "flex-1 border-x border-white/10 flex flex-col min-h-screen",
            currentView === 'messages' ? "max-w-none" : "max-w-2xl"
          )}>
            {renderView()}
          </main>

          {currentView !== 'messages' && <RightSidebar />}
          
          <footer className="fixed bottom-0 left-0 right-0 h-12 border-t border-white/10 px-6 flex items-center justify-between bg-black/80 backdrop-blur-md z-50 hidden lg:flex">
            <div className="flex items-center gap-6">
               <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Quick Mood</span>
               <div className="flex items-center gap-2">
                  <button 
                    onClick={() => updateMood('🔥 Hype')}
                    className={cn(
                      "px-3 py-1 border rounded-full text-[10px] font-bold transition-all",
                      profile?.mood === '🔥 Hype' ? "bg-orange-500 text-white border-orange-500" : "bg-orange-500/10 text-orange-400 border-orange-500/20 hover:bg-orange-500 hover:text-white"
                    )}
                  >
                    🔥 Hype
                  </button>
                  <button 
                    onClick={() => updateMood('🎮 Gaming')}
                    className={cn(
                      "px-3 py-1 border rounded-full text-[10px] font-bold transition-all",
                      profile?.mood === '🎮 Gaming' ? "bg-blue-500 text-white border-blue-500" : "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500 hover:text-white"
                    )}
                  >
                    🎮 Gaming
                  </button>
                  <button 
                    onClick={() => updateMood('📚 Study')}
                    className={cn(
                      "px-3 py-1 border rounded-full text-[10px] font-bold transition-all",
                      profile?.mood === '📚 Study' ? "bg-emerald-500 text-white border-emerald-500" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500 hover:text-white"
                    )}
                  >
                    📚 Study
                  </button>
                  <button 
                    onClick={() => updateMood('🎵 Music')}
                    className={cn(
                      "px-3 py-1 border rounded-full text-[10px] font-bold transition-all",
                      profile?.mood === '🎵 Music' ? "bg-pink-500 text-white border-pink-500" : "bg-pink-500/10 text-pink-400 border-pink-500/20 hover:bg-pink-500 hover:text-white"
                    )}
                  >
                    🎵 Music
                  </button>
                  <button 
                    onClick={() => updateMood('😴 Chill')}
                    className={cn(
                      "px-3 py-1 border rounded-full text-[10px] font-bold transition-all",
                      profile?.mood === '😴 Chill' ? "bg-slate-500 text-white border-slate-500" : "bg-slate-500/10 text-slate-400 border-slate-500/20 hover:bg-slate-500 hover:text-white"
                    )}
                  >
                    😴 Chill
                  </button>
               </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] text-slate-500 font-medium">Supabase Storage Optimized</span>
            </div>
          </footer>

          <MobileNav currentView={currentView} onViewChange={setCurrentView} />
        </div>
      ) : (
        <AuthModal />
      )}
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
