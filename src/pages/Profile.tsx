import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import VideoBackground from '@/components/VideoBackground';
import MiniMusicPlayer from '@/components/MiniMusicPlayer';
import SocialLink from '@/components/SocialLink';
import VoidLogo from '@/components/VoidLogo';
import { Swords } from 'lucide-react';
import Footer from '@/components/Footer';
import AnimatedName from '@/components/AnimatedName';
import DecoratedAvatar from '@/components/DecoratedAvatar';
import ProfileBadges from '@/components/ProfileBadges';
import ViewerCount from '@/components/ViewerCount';
import ReportButton from '@/components/ReportButton';
import PageLoadingAnimation from '@/components/PageLoadingAnimation';
import GreetingOverlay from '@/components/GreetingOverlay';
import SuspendedPage from '@/components/SuspendedPage';
import Seo from '@/components/Seo';
import ProductShowcase from '@/components/profile/ProductShowcase';
import ActiveBattles from '@/components/profile/ActiveBattles';
import PageEffects from '@/components/PageEffects';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { useGeoLocation } from '@/hooks/useGeoLocation';
import { useCustomFont } from '@/hooks/useCustomFont';
import { useTiltEffect } from '@/hooks/useTiltEffect';
import { TIER_LIMITS } from '@/types/database';
import type { Profile, SocialLink as SocialLinkType, LinkTheme, NameDecoration, AvatarDecoration, FontFamily, UserTier } from '@/types/database';
import type { LinkCardStyle } from '@/components/admin/LinkCardStyleSelector';

const PublicProfile = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const { isIndia } = useGeoLocation();
  const [links, setLinks] = useState<SocialLinkType[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [showLoading, setShowLoading] = useState(true);
  const [showGreeting, setShowGreeting] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [challengeLoading, setChallengeLoading] = useState(false);
  
  // Tilt effect hook
  const { containerRef, tiltStyle } = useTiltEffect(8);
  
  // Audio element ref for video sync
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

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
        setDataLoading(false);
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
      setDataLoading(false);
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

  // Handle loading complete - show greeting if enabled, otherwise show profile
  const handleLoadingComplete = useCallback(() => {
    setShowLoading(false);
    // If greeting is enabled, show greeting overlay
    if (profile?.greeting_enabled && profile?.greeting_message) {
      setShowGreeting(true);
    }
  }, [profile?.greeting_enabled, profile?.greeting_message]);

  // Handle greeting enter
  const handleGreetingEnter = useCallback(() => {
    setShowGreeting(false);
  }, []);

  // Get audio source - only from music_url, never from video to avoid duplicate audio
  const getAudioSource = () => {
    if (profile?.music_url) {
      return profile.music_url;
    }
    // Only use video audio if explicitly enabled AND there's no separate music
    if (profile?.use_video_audio && profile?.video_background_url && !profile?.music_url) {
      return profile.video_background_url;
    }
    return undefined;
  };

  // Show loading animation while data is loading (skip if greeting will be shown)
  if (showLoading || dataLoading) {
    // If greeting is enabled, use shorter loading time
    const hasGreeting = profile?.greeting_enabled && profile?.greeting_message;
    return (
      <PageLoadingAnimation 
        onComplete={handleLoadingComplete}
        minDuration={hasGreeting ? 500 : (dataLoading ? 2000 : 1500)}
      />
    );
  }

  // Show greeting overlay if enabled
  if (showGreeting && profile?.greeting_message) {
    return (
      <GreetingOverlay 
        message={profile.greeting_message}
        onEnter={handleGreetingEnter}
      />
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

  // Determine if video should be muted - mute if we're playing audio separately
  const shouldMuteVideo = !!audioSource || !profile.use_video_audio;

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

  // Show suspended page if profile is suspended
  if ((profile as any).is_suspended) {
    return <SuspendedPage reason={(profile as any).suspension_reason} />;
  }

  // Custom cursor style
  const cursorStyle = profile.custom_cursor && profile.custom_cursor !== 'default'
    ? { cursor: profile.custom_cursor }
    : {};

  return (
    <div 
      ref={containerRef}
      className={`relative min-h-screen flex flex-col ${themeClass} ${getFontClass(fontFamilySetting)}`}
      style={{ ...customFontStyle, ...tiltStyle, ...cursorStyle }}
    >
      <Seo
        title={`${profile.display_name}${profile.username ? ` (@${profile.username})` : ''} | Élanor Caelure`}
        description={profile.bio?.slice(0, 160) || `${profile.display_name} on Élanor Caelure — links, music, and more.`}
        path={`/${profile.username || ''}`}
        image={profile.avatar_url || undefined}
        type="profile"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: profile.display_name,
            alternateName: profile.username || undefined,
            description: profile.bio || undefined,
            image: profile.avatar_url || undefined,
            url: `https://voidlinks.lovable.app/${profile.username || ''}`,
          },
        }}
      />
      {/* Page Effects */}
      <PageEffects effect={profile.page_effect} />

      <VideoBackground 
        videoUrl={profile.video_background_url || undefined}
        imageUrl={profile.image_background_url || undefined}
        muted={shouldMuteVideo}
        syncWithAudio={audioElementRef.current}
      />

      {/* Mini Music Player - Top Left with Autoplay */}
      {audioSource && (
        <MiniMusicPlayer 
          audioUrl={audioSource}
          trackName={profile.use_video_audio && !profile.music_url ? "Video Audio" : "♪"}
          autoPlay={true}
          onAudioRef={(ref) => { audioElementRef.current = ref; }}
        />
      )}

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="flex justify-center mb-8 animate-fade-in">
            <VoidLogo />
          </div>

          <div className="flex flex-col items-center text-center animate-scale-in mb-8">
            {/* Avatar */}
            <div className="mb-6 tilt-element">
              <DecoratedAvatar
                url={profile.avatar_url}
                name={profile.display_name}
                decoration={profile.avatar_decoration as AvatarDecoration}
              />
            </div>
            
            {/* Name - Always centered */}
            <div className="flex flex-col items-center justify-center mb-2 tilt-element">
              <AnimatedName 
                name={profile.display_name}
                decoration={profile.name_decoration as NameDecoration}
                style={profile.font_color ? { color: profile.font_color } : undefined}
                className="justify-center"
              />
              
              {/* Badges - Below the name */}
              <div className="mt-2">
                <ProfileBadges profileId={profile.id} tier={tier} />
              </div>
            </div>

            {/* Viewer count */}
            <ViewerCount profileId={profile.id} className="mb-2" />

            {profile.bio && (
              <p 
                className="text-muted-foreground text-lg max-w-xs leading-relaxed tilt-element"
                style={profile.bio_font_color ? { color: profile.bio_font_color } : undefined}
              >
                {profile.bio}
              </p>
            )}
          </div>

          <div className="space-y-3 stagger-children">
            {filteredLinks.map((link, index) => (
              <div 
                key={link.id} 
                className="tilt-element"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <SocialLink
                  platform={link.platform}
                  url={link.url}
                  label={link.label || undefined}
                  theme={theme}
                  cardStyle={(profile.link_card_style as LinkCardStyle) || 'default'}
                  onClick={() => trackClick(link.id)}
                />
              </div>
            ))}
          </div>

          {/* Product Showcase */}
          {profile.id && username && (
            <ProductShowcase 
              profileId={profile.id} 
              username={username} 
              maxItems={3}
            />
          )}

          {/* Active Battles */}
          {profile.id && <ActiveBattles profileId={profile.id} />}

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

          {/* Challenge & Report buttons */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={challengeLoading}
              onClick={async () => {
                setChallengeLoading(true);
                try {
                  const { data: { user: currentUser } } = await supabase.auth.getUser();
                  if (!currentUser) {
                    toast({ title: 'Log in to challenge someone', variant: 'destructive' });
                    navigate('/auth');
                    return;
                  }
                  const { data: myProfile } = await supabase
                    .from('profiles')
                    .select('id, username')
                    .eq('user_id', currentUser.id)
                    .single();
                  if (!myProfile || !myProfile.username) {
                    toast({ title: 'Set up your username first', variant: 'destructive' });
                    return;
                  }
                  if (myProfile.id === profile.id) {
                    toast({ title: "You can't challenge yourself!", variant: 'destructive' });
                    return;
                  }
                  const { error } = await supabase
                    .from('profile_battles')
                    .insert({ profile_a_id: myProfile.id, profile_b_id: profile.id });
                  if (error) throw error;
                  toast({ title: '⚔️ Battle started!' });
                  navigate('/battles');
                } catch (err) {
                  console.error(err);
                  toast({ title: 'Failed to start battle', variant: 'destructive' });
                } finally {
                  setChallengeLoading(false);
                }
              }}
              className="gap-2"
            >
              <Swords className="h-4 w-4" />
              {challengeLoading ? 'Starting...' : 'Challenge'}
            </Button>
            <ReportButton profileId={profile.id} musicUrl={profile.music_url} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PublicProfile;
