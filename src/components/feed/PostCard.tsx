import React from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Bookmark } from 'lucide-react';
import { Post, UserProfile } from '../../types';
import { formatDate, cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';

interface PostCardProps {
  post: Post;
  author: UserProfile;
  key?: any;
}

export const PostCard = ({ post, author }: PostCardProps) => {
  return (
    <GlassCard hover className="mb-4 animate-fade-in group">
      <div className="flex gap-4">
        <img 
          src={author.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${author.uid}`} 
          alt={author.displayName}
          className="w-12 h-12 rounded-full border-2 border-white/5"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-hype-text hover:underline cursor-pointer">{author.displayName}</span>
                {post.likesCount > 1000 && (
                  <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded uppercase font-black tracking-tighter">Rising Creator</span>
                )}
              </div>
              <p className="text-hype-text-muted text-xs lowercase">@{author.username} • {formatDate(post.createdAt || new Date())}</p>
            </div>
            <div className="px-2 py-1 bg-hype-card rounded text-[10px] text-hype-text-muted capitalize">{post.type}</div>
          </div>

          <p className="text-hype-text leading-relaxed mb-4 whitespace-pre-wrap">
            {post.content}
          </p>

          {post.images && post.images.length > 0 && (
            <div className={cn(
              "grid gap-2 mb-4 rounded-2xl overflow-hidden border border-white/5",
              post.images.length === 1 ? "grid-cols-1" : "grid-cols-2"
            )}>
              {post.images.map((url, i) => (
                <img 
                  key={i} 
                  src={url} 
                  alt="" 
                  className={cn(
                    "w-full h-full object-cover aspect-video",
                    post.images.length === 3 && i === 0 ? "row-span-2 aspect-square" : ""
                  )}
                  loading="lazy"
                />
              ))}
            </div>
          )}

          <div className="flex items-center justify-between max-w-sm pt-2">
            <button className="flex items-center gap-2 text-hype-text-muted hover:text-blue-400 transition-colors group/btn">
              <div className="p-2 rounded-full group-hover/btn:bg-blue-400/10">
                <MessageCircle size={18} />
              </div>
              <span className="text-xs">{post.commentsCount || 0}</span>
            </button>
            
            <button className="flex items-center gap-2 text-hype-text-muted hover:text-green-400 transition-colors group/btn">
              <div className="p-2 rounded-full group-hover/btn:bg-green-400/10">
                <Share2 size={18} />
              </div>
              <span className="text-xs">{post.repostsCount || 0}</span>
            </button>

            <button className="flex items-center gap-2 text-hype-text-muted hover:text-rose-500 transition-colors group/btn">
              <div className="p-2 rounded-full group-hover/btn:bg-rose-500/10">
                <Heart size={18} />
              </div>
              <span className="text-xs">{post.likesCount || 0}</span>
            </button>

            <button className="text-hype-text-muted hover:text-purple-400 transition-colors group/btn">
              <div className="p-2 rounded-full group-hover/btn:bg-purple-400/10">
                <Share2 size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
