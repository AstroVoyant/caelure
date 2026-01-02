import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import VideoBackground from '@/components/VideoBackground';
import MiniMusicPlayer from '@/components/MiniMusicPlayer';
import SocialLink from '@/components/SocialLink';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import AnimatedName from '@/components/AnimatedName';
import DecoratedAvatar from '@/components/DecoratedAvatar';
import ProfileBadges from '@/components/ProfileBadges';
import ViewerCount from '@/components/ViewerCount';
import ReportButton from '@/components/ReportButton';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useGeoLocation } from '@/hooks/useGeoLocation';
import { useCustomFont } from '@/hooks/useCustomFont';
import { TIER_LIMITS } from '@/types/database';
import type { Profile, SocialLink as SocialLinkType, LinkTheme, NameDecoration, AvatarDecoration, FontFamily, UserTier } from '@/types/database';

const PublicProfile = () => {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const { isIndia } = useGeoLocation();
  const [links, setLinks] = useState<SocialLinkType[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Custom font loading
  const { fontLoaded, fontFamily: loadedFontFamily } = useCustomFont(
    profile?.font_family === 'custom' ? profile?.custom_font_url : null
  );

  useEffect(() => {
    if (username) {
      fetchProfile();
    }
  }, [username]);

  const fetchProfile = async () => {
    try {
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

  // Get audio from video when use_video_audio is true and no music_url
  const getAudioSource = () => {
    if (profile?.music_url) {
      return profile.music_url;
    }
    if (profile?.use_video_audio && profile?.video_background_url) {
      return profile.video_background_url;
    }
    return undefined;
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
  const audioSource = getAudioSource();
  const fontFamilySetting = profile.font_family || 'default';
  const tier = (profile.tier as UserTier) || 'free';
  const tierLimits = TIER_LIMITS[tier];

  // Filter out TikTok for Indian users
  const filteredLinks = isIndia 
    ? links.filter(link => link.platform.toLowerCase() !== 'tiktok')
    : links;

  const getFontClass = (font: FontFamily) => {
    const fontMap: Record<FontFamily, string> = {
      default: '',
      serif: 'font-serif',
      mono: 'font-mono',
      cursive: 'font-cursive',
      display: 'font-display',
      retro: 'font-retro',
      elegant: 'font-elegant',
      bold: 'font-bold-display',
      minimal: 'font-minimal',
      custom: '',
    };
    return fontMap[font] || '';
  };

  // Build custom font style
  const customFontStyle = fontFamilySetting === 'custom' && fontLoaded && loadedFontFamily
    ? { fontFamily: `"${loadedFontFamily}", sans-serif` }
    : {};

  return (
    <div 
      className={`relative min-h-screen flex flex-col ${themeClass} ${getFontClass(fontFamilySetting)}`}
      style={customFontStyle}
    >
      <VideoBackground 
        videoUrl={profile.video_background_url || undefined}
        imageUrl={profile.image_background_url || undefined}
        muted={!profile.use_video_audio || !!profile.music_url}
      />

      {/* Mini Music Player - Top Left with Autoplay */}
      {audioSource && (
        <MiniMusicPlayer 
          audioUrl={audioSource}
          trackName={profile.use_video_audio && !profile.music_url ? "Video Audio" : "♪"}
          autoPlay={true}
        />
      )}

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="flex justify-center mb-8">
            <VoidLogo />
          </div>

          <div className="flex flex-col items-center text-center animate-scale-in mb-8">
            <div className="mb-6">
              <DecoratedAvatar
                url={profile.avatar_url}
                name={profile.display_name}
                decoration={profile.avatar_decoration as AvatarDecoration}
              />
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <AnimatedName 
                name={profile.display_name}
                decoration={profile.name_decoration as NameDecoration}
                style={profile.font_color ? { color: profile.font_color } : undefined}
              />
              <ProfileBadges profileId={profile.id} tier={tier} />
            </div>

            {/* Viewer count */}
            <ViewerCount profileId={profile.id} className="mb-2" />

            {profile.bio && (
              <p 
                className="text-muted-foreground text-lg max-w-xs leading-relaxed"
                style={profile.bio_font_color ? { color: profile.bio_font_color } : undefined}
              >
                {profile.bio}
              </p>
            )}
          </div>

          <div className="space-y-3 stagger-children">
            {filteredLinks.map((link) => (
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

          {/* Hide "Create your own" if premium+ */}
          {!tierLimits.hideVoidBranding && (
            <div className="mt-8 text-center">
              <Link to="/">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                  Create your own Void Links page
                </Button>
              </Link>
            </div>
          )}

          {/* Report button */}
          <div className="mt-4 text-center">
            <ReportButton profileId={profile.id} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PublicProfile;
