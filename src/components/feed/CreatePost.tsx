import React, { useState, useRef } from 'react';
import { Image, Smile, MapPin, Loader2, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { cn } from '../../lib/utils';
import { handleSupabaseError, OperationType } from '../../lib/supabaseErrorHandlers';
import { uploadImage } from '../../lib/storage';

export const CreatePost = () => {
  const { profile } = useAuth();
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Limit to 4 images
    const newFiles = [...selectedImages, ...files].slice(0, 4);
    setSelectedImages(newFiles);

    // Create previews
    const newPreviews = newFiles.map(file => URL.createObjectURL(file));
    setPreviewUrls(newPreviews);
  };

  const removeImage = (index: number) => {
    const newFiles = [...selectedImages];
    newFiles.splice(index, 1);
    setSelectedImages(newFiles);

    const newPreviews = [...previewUrls];
    newPreviews.splice(index, 1);
    setPreviewUrls(newPreviews);
  };

  const handlePost = async () => {
    if ((!content.trim() && selectedImages.length === 0) || !profile) return;
    
    setIsLoading(true);
    try {
      // 1. Upload images first
      const uploadedUrls: string[] = [];
      for (const file of selectedImages) {
        const url = await uploadImage(file, 'images', 'posts');
        if (url) uploadedUrls.push(url);
      }

      // 2. Create post
      const { error } = await supabase.from('posts').insert([{
        authorId: profile.uid,
        content: content.trim(),
        images: uploadedUrls,
        likesCount: 0,
        commentsCount: 0,
        repostsCount: 0,
        hashtags: content.match(/#\w+/g) || [],
        type: 'post',
        createdAt: new Date().toISOString(),
      }]);
      
      if (error) throw error;
      setContent('');
      setSelectedImages([]);
      setPreviewUrls([]);
    } catch (err) {
      handleSupabaseError(err, OperationType.CREATE, 'posts');
    } finally {
      setIsLoading(false);
    }
  };

  if (!profile) return null;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md mb-6 ring-1 ring-white/5">
      <div className="flex gap-4">
        <img 
          src={profile.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.uid}`} 
          alt={profile.displayName} 
          className="w-12 h-12 rounded-full border-2 border-white/5 shrink-0"
        />
        <div className="flex-1 space-y-4">
          <textarea
            placeholder={`What's the hype today, ${profile.displayName.split(' ')[0]}?`}
            className="w-full bg-transparent border-none focus:ring-0 text-lg placeholder:text-slate-600 focus:outline-none resize-none min-h-[60px]"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          {previewUrls.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-2">
              {previewUrls.map((url, i) => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden group">
                  <img src={url} className="w-full h-full object-cover" loading="lazy" />
                  <button 
                    onClick={() => removeImage(i)}
                    className="absolute top-2 right-2 p-1 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <input 
                type="file" 
                accept="image/*" 
                multiple 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleImageSelect}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 text-slate-400 hover:text-blue-400 text-xs font-medium transition-colors"
                disabled={selectedImages.length >= 4}
              >
                <Image size={16} />
                Media
              </button>
              <button className="flex items-center gap-1.5 text-slate-400 hover:text-purple-400 text-xs font-medium transition-colors ml-2">
                <Smile size={16} />
                Mood
              </button>
            </div>
            
            <div className="flex items-center gap-4">
               <span className={cn(
                 "text-[10px] font-mono",
                 content.length > 280 ? "text-rose-500" : "text-slate-500"
               )}>
                 {content.length}/280
               </span>
               <Button 
                onClick={handlePost} 
                disabled={(!content.trim() && selectedImages.length === 0) || content.length > 280 || isLoading}
                className="rounded-full px-6 py-1.5 text-sm font-bold shadow-lg"
                isLoading={isLoading}
               >
                Hype It
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
