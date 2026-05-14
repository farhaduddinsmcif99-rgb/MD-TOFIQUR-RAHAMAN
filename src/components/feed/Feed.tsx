import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Post, UserProfile } from '../../types';
import { PostCard } from './PostCard';
import { CreatePost } from './CreatePost';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { handleSupabaseError, OperationType } from '../../lib/supabaseErrorHandlers';

export const Feed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<(Post & { author: UserProfile })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    fetchPosts();

    // Subscribe to new posts
    const subscription = supabase
      .channel('public:posts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => {
        fetchPosts();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [user]);

  async function fetchPosts() {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*, author:profiles(*)')
        .order('createdAt', { ascending: false })
        .limit(50);

      if (error) throw error;
      setPosts(data as (Post & { author: UserProfile })[]);
    } catch (error) {
      handleSupabaseError(error, OperationType.LIST, 'posts');
    } finally {
      setLoading(false);
    }
  }

  if (!user) return null;

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="animate-spin text-hype-blue" size={32} />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <CreatePost />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} author={post.author} />
      ))}
      
      {posts.length === 0 && (
        <div className="text-center py-20 bg-hype-card/20 rounded-3xl border border-dashed border-hype-border">
          <p className="text-gray-500 font-medium italic">No hypes yet. Be the first!</p>
        </div>
      )}
    </div>
  );
};
