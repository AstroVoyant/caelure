import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface LinkAnalytics {
  link_id: string;
  platform: string;
  label: string;
  total_clicks: number;
  clicks_today: number;
  clicks_this_week: number;
}

export function useAnalytics() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<LinkAnalytics[]>([]);
  const [totalClicks, setTotalClicks] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchAnalytics();
    }
  }, [user]);

  const fetchAnalytics = async () => {
    if (!user) return;

    try {
      // Get profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!profileData) {
        setLoading(false);
        return;
      }

      // Get links with click counts
      const { data: linksData } = await supabase
        .from('social_links')
        .select('id, platform, label')
        .eq('profile_id', profileData.id);

      if (!linksData) {
        setLoading(false);
        return;
      }

      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
      const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7).toISOString();

      const analyticsData: LinkAnalytics[] = [];
      let total = 0;

      for (const link of linksData) {
        // Total clicks
        const { count: totalCount } = await supabase
          .from('link_clicks')
          .select('*', { count: 'exact', head: true })
          .eq('link_id', link.id);

        // Today's clicks
        const { count: todayCount } = await supabase
          .from('link_clicks')
          .select('*', { count: 'exact', head: true })
          .eq('link_id', link.id)
          .gte('clicked_at', startOfDay);

        // This week's clicks
        const { count: weekCount } = await supabase
          .from('link_clicks')
          .select('*', { count: 'exact', head: true })
          .eq('link_id', link.id)
          .gte('clicked_at', startOfWeek);

        analyticsData.push({
          link_id: link.id,
          platform: link.platform,
          label: link.label || link.platform,
          total_clicks: totalCount || 0,
          clicks_today: todayCount || 0,
          clicks_this_week: weekCount || 0,
        });

        total += totalCount || 0;
      }

      setAnalytics(analyticsData);
      setTotalClicks(total);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const trackClick = async (linkId: string) => {
    try {
      await supabase.from('link_clicks').insert({
        link_id: linkId,
        user_agent: navigator.userAgent,
        referrer: document.referrer || null,
      });
    } catch (error) {
      console.error('Error tracking click:', error);
    }
  };

  return {
    analytics,
    totalClicks,
    loading,
    trackClick,
    refetch: fetchAnalytics,
  };
}
