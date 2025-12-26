import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import VideoBackground from '@/components/VideoBackground';
import MusicPlayer from '@/components/MusicPlayer';
import ProfileCard from '@/components/ProfileCard';
import SocialLink from '@/components/SocialLink';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import type { Profile, SocialLink as SocialLinkType, LinkTheme } from '@/types/database';

const PublicProfile = () => {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [links, setLinks] = useState<SocialLinkType[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (username) {
      fetchProfile();
    }
  }, [username]);

  const fetchProfile = async () => {
    try {
      // Fetch profile by username
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .maybeSingle();

      if (profileError) throw profileError;
      
      if (!profileData) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setProfile(profileData as Profile);

      // Fetch active links for this profile
      const { data: linksData, error: linksError } = await supabase
        .from('social_links')
        .select('*')
        .eq('profile_id', profileData.id)
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (linksError) throw linksError;
      setLinks(linksData as SocialLinkType[]);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setNotFound(true);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (notFound || !profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center void-pattern p-4">
        <VoidLogo />
        <h1 className="text-2xl font-display font-bold text-foreground mt-8 mb-4">
          Profile Not Found
        </h1>
        <p className="text-muted-foreground mb-8 text-center">
          The profile you're looking for doesn't exist or hasn't been set up yet.
        </p>
        <Link to="/">
          <Button className="bg-gradient-glow hover:opacity-90">
            Go to Homepage
          </Button>
        </Link>
      </div>
    );
  }

  const theme: LinkTheme = profile.theme || 'void';
  const themeClass = `theme-${theme}`;

  return (
    <div className={`relative min-h-screen flex flex-col ${themeClass}`}>
      <VideoBackground 
        videoUrl={profile.video_background_url || undefined}
      />

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="flex justify-center mb-8">
            <VoidLogo />
          </div>

          <div className="mb-8">
            <ProfileCard 
              name={profile.display_name}
              bio={profile.bio || ''}
              avatarUrl={profile.avatar_url || ''}
              editable={false}
            />
          </div>

          {profile.music_url && (
            <div className="mb-6">
              <MusicPlayer 
                audioUrl={profile.music_url}
                trackName="Background Music"
                artistName={profile.display_name}
              />
            </div>
          )}

          <div className="space-y-3 stagger-children">
            {links.map((link) => (
              <SocialLink
                key={link.id}
                platform={link.platform}
                url={link.url}
                label={link.label || undefined}
                theme={theme}
                onClick={() => trackClick(link.id)}
              />
            ))}
          </div>

          {links.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No links yet.</p>
            </div>
          )}

          <div className="mt-8 text-center">
            <Link to="/">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Create your own Void Links page
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PublicProfile;