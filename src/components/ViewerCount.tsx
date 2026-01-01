import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Eye } from 'lucide-react';

interface ViewerCountProps {
  profileId: string;
  className?: string;
}

const ViewerCount = ({ profileId, className = '' }: ViewerCountProps) => {
  const [viewCount, setViewCount] = useState<number | null>(null);

  useEffect(() => {
    trackView();
    fetchViewCount();
  }, [profileId]);

  const trackView = async () => {
    try {
      await supabase.from('profile_views').insert({
        profile_id: profileId,
        user_agent: navigator.userAgent,
        referrer: document.referrer || null,
      });
    } catch (error) {
      console.error('Error tracking view:', error);
    }
  };

  const fetchViewCount = async () => {
    try {
      const { count, error } = await supabase
        .from('profile_views')
        .select('*', { count: 'exact', head: true })
        .eq('profile_id', profileId);

      if (error) throw error;
      setViewCount(count || 0);
    } catch (error) {
      console.error('Error fetching view count:', error);
    }
  };

  if (viewCount === null) return null;

  const formatCount = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <div className={`flex items-center gap-1.5 text-muted-foreground text-sm ${className}`}>
      <Eye className="h-4 w-4" />
      <span>{formatCount(viewCount)} views</span>
    </div>
  );
};

export default ViewerCount;
