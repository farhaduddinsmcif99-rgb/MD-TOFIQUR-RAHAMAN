import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { Chat, UserProfile } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { Loader2, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

import { handleSupabaseError, OperationType } from '../../lib/supabaseErrorHandlers';

export const ChatList = ({ onSelectChat, selectedChatId }: { onSelectChat: (id: string) => void, selectedChatId?: string }) => {
  const { profile } = useAuth();
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) return;

    fetchChats();

    const subscription = supabase
      .channel('public:chats')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'chats',
        filter: `participants=cs.{${profile.uid}}` 
      }, () => {
        fetchChats();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [profile]);

  async function fetchChats() {
    try {
      const { data, error } = await supabase
        .from('chats')
        .select('*')
        .contains('participants', [profile?.uid])
        .order('updatedAt', { ascending: false });

      if (error) throw error;

      const chatsData = await Promise.all((data as Chat[]).map(async (chat) => {
        const otherId = chat.participants.find(id => id !== profile?.uid);
        if (otherId) {
          const { data: userData } = await supabase
            .from('profiles')
            .select('*')
            .eq('uid', otherId)
            .single();
          chat.participantProfiles = [userData as UserProfile];
        }
        return chat;
      }));

      setChats(chatsData);
    } catch (error) {
      handleSupabaseError(error, OperationType.LIST, 'chats');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-hype-border">
        <h2 className="text-xl font-bold mb-4 Outfit">Messages</h2>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            placeholder="Search chats..." 
            className="w-full bg-hype-dark-bg border border-hype-border rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-hype-blue"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex justify-center p-8"><Loader2 className="animate-spin text-hype-blue" /></div>
        ) : chats.map(chat => {
          const otherUser = chat.participantProfiles?.[0];
          return (
            <div
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={cn(
                "p-4 flex items-center gap-3 cursor-pointer hover:bg-hype-card transition-colors",
                selectedChatId === chat.id && "bg-hype-card border-r-2 border-hype-blue"
              )}
            >
              <img src={otherUser?.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${otherUser?.uid}`} className="w-12 h-12 rounded-full" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <p className="font-bold truncate">{otherUser?.displayName || 'Unknown'}</p>
                </div>
                <p className="text-xs text-gray-500 truncate">
                  {chat.lastMessage?.content || 'No messages yet'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
