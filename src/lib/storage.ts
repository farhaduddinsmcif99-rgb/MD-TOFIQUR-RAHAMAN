import { supabase } from './supabase';
import imageCompression from 'browser-image-compression';

export async function uploadImage(file: File, bucket: string = 'images', folder: string = 'uploads') {
  try {
    // 1. Validate file size (1MB limit)
    if (file.size > 1024 * 1024) {
      // We will compress it anyway, but good to check if it's vastly over and maybe fail fast if it's a huge video file or something
      // Actually image compression handles this.
    }

    // 2. Compression options
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      fileType: 'image/webp' as const, // Prefer WebP as requested
    };

    // 3. Compress
    const compressedFile = await imageCompression(file, options);

    // 4. Generate unique path
    const fileExt = compressedFile.name.split('.').pop() || 'webp';
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    // 5. Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, compressedFile, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) throw error;

    // 6. Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error('Error in uploadImage:', error);
    return null;
  }
}
