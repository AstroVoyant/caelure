import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface ViewerCountProps {
  profileId: string;
  className?: string;
}

/**
 * Silently records a profile view for analytics.
 * The visible count has been removed from public profile pages — viewership
 * is now reserved for the owner's Analytics view only.
 */
const ViewerCount = ({ profileId }: ViewerCountProps) => {
  useEffect(() => {
    if (!profileId) return;
    supabase
      .from('profile_views')
      .insert({ profile_id: profileId })
      .then(() => undefined);
  }, [profileId]);

  return null;
};

export default ViewerCount;
