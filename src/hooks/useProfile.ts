import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Profile, SocialLink, LinkTheme } from '@/types/database';
import { toast } from '@/hooks/use-toast';
import { validateUrl, sanitizeUrl } from '@/lib/validators';

export function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchLinks();
    } else {
      setProfile(null);
      setLinks([]);
      setLoading(false);
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;
      setProfile(data as Profile | null);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLinks = async () => {
    if (!user) return;
    
    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!profileData) return;

      const { data, error } = await supabase
        .from('social_links')
        .select('*')
        .eq('profile_id', profileData.id)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setLinks(data as SocialLink[]);
    } catch (error) {
      console.error('Error fetching links:', error);
    }
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user || !profile) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('user_id', user.id);

      if (error) throw error;
      
      setProfile({ ...profile, ...updates });
      toast({ title: 'Profile updated successfully!' });
    } catch (error) {
      console.error('Error updating profile:', error);
      toast({ title: 'Failed to update profile', variant: 'destructive' });
    }
  };

  const updateTheme = async (theme: LinkTheme) => {
    await updateProfile({ theme });
  };

  const addLink = async (link: Omit<SocialLink, 'id' | 'profile_id' | 'created_at' | 'updated_at'>) => {
    if (!profile) return;

    // Validate URL before inserting
    const validation = validateUrl(link.url);
    if (!validation.isValid) {
      toast({ title: validation.error || 'Invalid URL', variant: 'destructive' });
      return;
    }

    const sanitizedUrl = sanitizeUrl(link.url);

    try {
      const { data, error } = await supabase
        .from('social_links')
        .insert({
          ...link,
          url: sanitizedUrl,
          profile_id: profile.id,
        })
        .select()
        .single();

      if (error) throw error;
      
      setLinks([...links, data as SocialLink]);
      toast({ title: 'Link added successfully!' });
    } catch (error) {
      console.error('Error adding link:', error);
      toast({ title: 'Failed to add link', variant: 'destructive' });
    }
  };

  const updateLink = async (id: string, updates: Partial<SocialLink>) => {
    try {
      const { error } = await supabase
        .from('social_links')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      setLinks(links.map(link => link.id === id ? { ...link, ...updates } : link));
      toast({ title: 'Link updated successfully!' });
    } catch (error) {
      console.error('Error updating link:', error);
      toast({ title: 'Failed to update link', variant: 'destructive' });
    }
  };

  const deleteLink = async (id: string) => {
    try {
      const { error } = await supabase
        .from('social_links')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      setLinks(links.filter(link => link.id !== id));
      toast({ title: 'Link deleted successfully!' });
    } catch (error) {
      console.error('Error deleting link:', error);
      toast({ title: 'Failed to delete link', variant: 'destructive' });
    }
  };

  const reorderLinks = async (reorderedLinks: SocialLink[]) => {
    try {
      const updates = reorderedLinks.map((link, index) => ({
        id: link.id,
        display_order: index,
      }));

      for (const update of updates) {
        await supabase
          .from('social_links')
          .update({ display_order: update.display_order })
          .eq('id', update.id);
      }
      
      setLinks(reorderedLinks.map((link, index) => ({ ...link, display_order: index })));
    } catch (error) {
      console.error('Error reordering links:', error);
      toast({ title: 'Failed to reorder links', variant: 'destructive' });
    }
  };

  return {
    profile,
    links,
    loading,
    updateProfile,
    updateTheme,
    addLink,
    updateLink,
    deleteLink,
    reorderLinks,
    refetch: fetchProfile,
  };
}
