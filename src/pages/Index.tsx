import { useState, useEffect } from 'react';
import { Link } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useAnalytics } from '@/hooks/useAnalytics';
import VideoBackground from '@/components/VideoBackground';
import MusicPlayer from '@/components/MusicPlayer';
import ProfileCard from '@/components/ProfileCard';
import SocialLink from '@/components/SocialLink';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Profile, SocialLink as SocialLinkType, LinkTheme } from '@/types/database';
import { Settings, Loader2 } from 'lucide-react';
import demoAvatar from '@/assets/demo-avatar.jpg';

// Demo data for unauthenticated users
const demoProfile = {
  name: "Alex Rivera",
  bio: "Digital creator & developer. Building the future, one pixel at a time.",
  avatarUrl: demoAvatar,
};

const demoLinks = [
  { id: '1', platform: "twitter", url: "https://twitter.com", label: "Follow on X" },
  { id: '2', platform: "instagram", url: "https://instagram.com", label: "Instagram" },
  { id: '3', platform: "youtube", url: "https://youtube.com", label: "YouTube Channel" },
  { id: '4', platform: "github", url: "https://github.com", label: "GitHub" },
  { id: '5', platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  { id: '6', platform: "spotify", url: "https://spotify.com", label: "Spotify Playlist" },
  { id: '7', platform: "discord", url: "https://discord.com", label: "Join Discord" },
  { id: '8', platform: "website", url: "https://example.com", label: "My Website" },
];

const Index = () => {
  const { user } = useAuth();
  const { trackClick } = useAnalytics();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [links, setLinks] = useState<SocialLinkType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      // Get profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (profileData) {
        setProfile(profileData as Profile);

        // Get links
        const { data: linksData } = await supabase
          .from('social_links')
          .select('*')
          .eq('profile_id', profileData.id)
          .eq('is_active', true)
          .order('display_order', { ascending: true });

        if (linksData) {
          setLinks(linksData as SocialLinkType[]);
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLinkClick = (linkId: string) => {
    trackClick(linkId);
  };

  const theme: LinkTheme = profile?.theme || 'void';
  const themeClass = `theme-${theme}`;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Use profile data if logged in, otherwise demo data
  const displayName = profile?.display_name || demoProfile.name;
  const displayBio = profile?.bio || demoProfile.bio;
  const displayAvatar = profile?.avatar_url || demoProfile.avatarUrl;
  const displayLinks = links.length > 0 ? links : demoLinks;

  return (
    <div className={`relative min-h-screen flex flex-col ${themeClass}`}>
      {/* Video/Image Background */}
      <VideoBackground 
        videoUrl={profile?.video_background_url || undefined}
      />

      {/* Admin Link (only for logged in users) */}
      {user && (
        <div className="absolute top-4 right-4 z-20">
          <Link to="/admin">
            <Button variant="ghost" size="icon" className="bg-background/20 backdrop-blur-sm hover:bg-background/40">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        <div className="w-full max-w-md mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <VoidLogo />
          </div>

          {/* Profile Card */}
          <div className="mb-8">
            <ProfileCard 
              name={displayName}
              bio={displayBio}
              avatarUrl={displayAvatar}
              editable={false}
            />
          </div>

          {/* Music Player */}
          {profile?.music_url && (
            <div className="mb-6">
              <MusicPlayer 
                audioUrl={profile.music_url}
                trackName="Background Music"
                artistName={displayName}
              />
            </div>
          )}

          {/* Social Links */}
          <div className="space-y-3 stagger-children">
            {displayLinks.map((link, index) => (
              <SocialLink
                key={link.id || index}
                platform={link.platform}
                url={link.url}
                label={link.label || undefined}
                theme={theme}
                onClick={() => link.id && handleLinkClick(link.id)}
              />
            ))}
          </div>

          {/* Auth Link for demo users */}
          {!user && (
            <div className="mt-8 text-center">
              <Link to="/auth">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                  Create your own Void Links page
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
