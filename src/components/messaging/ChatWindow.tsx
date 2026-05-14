import React, { useEffect, useState, useRef } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { Message } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Send, Image, MoreVertical } from 'lucide-react';
import { cn, formatTime } from '../../lib/utils';
import { handleSupabaseError, OperationType } from '../../lib/supabaseErrorHandlers';

export const ChatWindow = ({ chatId }: { chatId: string }) => {
  const { profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatId || !profile) return;

    fetchMessages();

    const subscription = supabase
      .channel(`public:messages:chat_id=eq.${chatId}`)
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'messages',
        filter: `chatId=eq.${chatId}` 
      }, (payload) => {
        setMessages(prev => [...prev, payload.new as Message]);
        setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [chatId, profile]);

  async function fetchMessages() {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('chatId', chatId)
        .order('createdAt', { ascending: true });

      if (error) throw error;
      setMessages(data as Message[]);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (error) {
      handleSupabaseError(error, OperationType.LIST, 'messages');
    }
  }

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !profile) return;

    const msg = content.trim();
    setContent('');
    try {
      const { error } = await supabase.from('messages').insert([{
        chatId: chatId,
        senderId: profile.uid,
        content: msg,
        read: false,
        createdAt: new Date().toISOString(),
      }]);
      if (error) throw error;
    } catch (err) {
      handleSupabaseError(err, OperationType.CREATE, 'messages');
    }
  };

  return (
    <div className="flex flex-col h-full bg-hype-dark-bg/20">
      <div className="p-4 glass flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="font-bold">Chat</span>
        </div>
        <Button variant="ghost" size="icon"><MoreVertical size={18} /></Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isMe = msg.senderId === profile?.uid;
          return (
            <div key={msg.id} className={cn("flex", isMe ? "justify-end" : "justify-start")}>
              <div className={cn(
                "max-w-[70%] p-3 rounded-2xl",
                isMe ? "bg-hype-blue text-black rounded-tr-none" : "glass rounded-tl-none"
              )}>
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                <p className={cn("text-[10px] mt-1 text-right", isMe ? "text-black/60" : "text-gray-500")}>
                  {formatTime(msg.createdAt || new Date())}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={sendMessage} className="p-4 border-t border-hype-border flex gap-2">
        <Button variant="outline" size="icon" type="button"><Image size={20} /></Button>
        <Input 
          placeholder="Type a message..." 
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <Button type="submit"><Send size={18} /></Button>
      </form>
    </div>
  );
};
