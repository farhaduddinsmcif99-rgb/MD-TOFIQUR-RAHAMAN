import React, { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';
import { UserStats, Badge } from '../ui/Badge';
import { Edit2, MapPin, Calendar, Link as LinkIcon, Zap, Trophy, MessageSquare, Camera } from 'lucide-react';
import { formatDate, cn } from '../../lib/utils';
import { uploadImage } from '../../lib/storage';
import { supabase } from '../../lib/supabase';
import { handleSupabaseError, OperationType } from '../../lib/supabaseErrorHandlers';

export const Profile = () => {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState('posts');
  const [isUpdating, setIsUpdating] = useState(false);
  const profileInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (file: File, type: 'profileImage' | 'bannerImage') => {
    if (!profile) return;
    setIsUpdating(true);
    try {
      const url = await uploadImage(file, 'images', `profiles/${type}`);
      if (url) {
        const { error } = await supabase
          .from('profiles')
          .update({ [type]: url })
          .eq('uid', profile.uid);
        
        if (error) throw error;
      }
    } catch (error) {
      handleSupabaseError(error, OperationType.UPDATE, 'profiles');
    } finally {
      setIsUpdating(false);
    }
  };

  if (!profile) return null;

  return (
    <div className="animate-fade-in">
      <div className="relative">
        <div className="h-48 w-full bg-gradient-to-br from-hype-blue/20 to-hype-purple/20 border-b border-hype-border relative group overflow-hidden">
          {profile.bannerImage ? (
            <img src={profile.bannerImage} className="w-full h-full object-cover" loading="lazy" />
          ) : (
            <div className="w-full h-full flex items-center justify-center opacity-20">
              <Zap size={48} className="text-hype-blue" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={bannerInputRef} 
              onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], 'bannerImage')}
            />
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2 text-white"
              onClick={() => bannerInputRef.current?.click()}
              disabled={isUpdating}
            >
              <Camera size={16} />
              Change Header
            </Button>
          </div>
        </div>
        <div className="absolute -bottom-16 left-6 flex items-end gap-4">
          <div className="relative group">
            <img 
              src={profile.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.uid}`} 
              alt={profile.displayName} 
              className="w-32 h-32 rounded-3xl border-4 border-hype-dark-bg bg-hype-card shadow-2xl object-cover"
            />
            <div className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
               <input 
                 type="file" 
                 accept="image/*" 
                 className="hidden" 
                 ref={profileInputRef} 
                 onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], 'profileImage')}
               />
               <button 
                onClick={() => profileInputRef.current?.click()}
                className="text-white p-2"
                disabled={isUpdating}
               >
                 <Camera size={24} />
               </button>
            </div>
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-hype-dark-bg rounded-full"></div>
          </div>
        </div>
        <div className="absolute -bottom-14 right-6">
          <Button variant="outline" className="rounded-full gap-2">
            <Edit2 size={16} />
            Edit Profile
          </Button>
        </div>
      </div>

      <div className="mt-20 px-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold Outfit">{profile.displayName}</h2>
          <p className="text-hype-blue font-medium">@{profile.username}</p>
        </div>

        <p className="text-gray-300 max-w-lg">{profile.bio}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1"><MapPin size={14} /> Neo City</div>
          <div className="flex items-center gap-1"><LinkIcon size={14} /> hype27.io/{profile.username}</div>
          <div className="flex items-center gap-1"><Calendar size={14} /> Joined {formatDate(profile.createdAt || new Date())}</div>
        </div>

        <UserStats 
          hypeScore={profile.hypeScore} 
          followers={profile.followersCount} 
          following={profile.followingCount} 
        />

        <div className="flex flex-wrap gap-2 pt-2">
          {profile.badges?.map(badge => (
            <Badge key={badge} label={badge} icon={Trophy} variant={badge === 'New Joiner' ? 'blue' : 'purple'} />
          ))}
          <Badge label="Active Member" icon={Zap} variant="purple" />
          <Badge label="Top Commenter" icon={MessageSquare} variant="gold" />
        </div>
      </div>

      <div className="mt-8 border-b border-hype-border flex">
        {['posts', 'replies', 'likes', 'media'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-4 text-sm font-semibold capitalize transition-all border-b-2",
              activeTab === tab ? "border-hype-blue text-hype-blue" : "border-transparent text-gray-500 hover:text-gray-300"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6">
        <div className="text-center py-20 bg-hype-card/20 rounded-3xl border border-dashed border-hype-border">
          <p className="text-gray-500 font-medium italic">No {activeTab} to show yet.</p>
        </div>
      </div>
    </div>
  );
};
