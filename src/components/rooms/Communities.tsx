import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Room } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';
import { Hash, Users, MessageCircle, Plus, Search } from 'lucide-react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { handleSupabaseError, OperationType } from '../../lib/supabaseErrorHandlers';

export const Communities = () => {
  const { user } = useAuth();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    fetchRooms();

    const subscription = supabase
      .channel('public:rooms')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rooms' }, () => {
        fetchRooms();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [user]);

  async function fetchRooms() {
    try {
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .order('memberCount', { ascending: false });

      if (error) throw error;
      setRooms(data as Room[]);
    } catch (error) {
      handleSupabaseError(error, OperationType.LIST, 'rooms');
    } finally {
      setLoading(false);
    }
  }

  const roomTypes = [
    { label: 'Study', icon: '📚', color: 'bg-blue-500' },
    { label: 'Gaming', icon: '🎮', color: 'bg-red-500' },
    { label: 'Music', icon: '🎵', color: 'bg-purple-500' },
    { label: 'Tech', icon: '💻', color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold Outfit">Communities</h2>
        <Button className="gap-2 rounded-full">
          <Plus size={18} />
          Create Room
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {roomTypes.map((type) => (
          <GlassCard key={type.label} hover className="flex flex-col items-center gap-2 p-6 cursor-pointer group">
            <span className="text-4xl group-hover:scale-110 transition-transform">{type.icon}</span>
            <span className="font-semibold">{type.label}</span>
          </GlassCard>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Users size={20} className="text-hype-purple" />
          Active Rooms
        </h3>
        
        {loading ? (
          <div className="flex justify-center p-12"><Loader2 className="animate-spin text-hype-blue" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rooms.length === 0 && (
              <p className="col-span-full text-center text-gray-500 py-12 glass rounded-3xl">No public rooms yet. Start one!</p>
            )}
            {rooms.map((room) => (
              <GlassCard key={room.id} hover className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-2xl">
                    {room.icon || '💬'}
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-hype-blue/10 text-hype-blue text-[10px] font-bold uppercase">
                    <Users size={12} />
                    {room.memberCount}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg">{room.name}</h4>
                  <p className="text-gray-500 text-sm line-clamp-2">{room.description}</p>
                </div>
                <Button variant="outline" className="w-full gap-2">
                  <MessageCircle size={18} />
                  Join Lounge
                </Button>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
