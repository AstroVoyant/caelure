import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

type BucketType = 'avatars' | 'backgrounds' | 'music';

export function useMediaUpload() {
  const { user } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const uploadFile = async (file: File, bucket: BucketType): Promise<string | null> => {
    if (!user) {
      toast({ title: 'You must be logged in to upload files', variant: 'destructive' });
      return null;
    }

    setUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
      
      toast({ title: 'File uploaded successfully!' });
      return data.publicUrl;
    } catch (error) {
      console.error('Error uploading file:', error);
      toast({ title: 'Failed to upload file', variant: 'destructive' });
      return null;
    } finally {
      setUploading(false);
    }
  };

  const createPreview = (file: File): string => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return url;
  };

  const clearPreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  return {
    uploadFile,
    uploading,
    previewUrl,
    createPreview,
    clearPreview,
  };
}
