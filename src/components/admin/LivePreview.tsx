import { Profile, SocialLink as SocialLinkType } from '@/types/database';
import AnimatedName from '@/components/AnimatedName';
import DecoratedAvatar from '@/components/DecoratedAvatar';
import SocialLink from '@/components/SocialLink';
import { useEffect } from 'react';

interface LivePreviewProps {
  profile: Profile;
  links: SocialLinkType[];
}

const LivePreview = ({ profile, links }: LivePreviewProps) => {
  const theme = profile.theme || 'void';
  const themeClass = `theme-${theme}`;

  // Inject custom font if specified
  useEffect(() => {
    if (profile.font_family === 'custom' && profile.custom_font_url) {
      const linkId = 'custom-font-preview';
      let link = document.getElementById(linkId) as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
      }
      link.href = profile.custom_font_url;
    }
  }, [profile.custom_font_url, profile.font_family]);

  const getFontClass = () => {
    const fontMap: Record<string, string> = {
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
    return fontMap[profile.font_family] || '';
  };

  const customFontStyle = profile.font_family === 'custom' && profile.custom_font_url 
    ? { fontFamily: '"CustomFont", sans-serif' } 
    : {};

  // Get background style
  const getBackgroundStyle = () => {
    if (profile.custom_gradient) {
      return { background: profile.custom_gradient };
    }
    if (profile.image_background_url) {
      return { 
        backgroundImage: `url(${profile.image_background_url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    }
    return {};
  };

  return (
    <div className="glass-card p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-foreground">Live Preview</h3>
        <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">Real-time</span>
      </div>

      {/* Preview Frame */}
      <div 
        className={`relative rounded-2xl overflow-hidden border border-border ${themeClass} ${getFontClass()}`}
        style={{ 
          height: '500px',
          ...customFontStyle
        }}
      >
        {/* Background */}
        <div 
          className="absolute inset-0 void-pattern"
          style={getBackgroundStyle()}
        />
        
        {/* Video Background Indicator */}
        {profile.video_background_url && !profile.image_background_url && (
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 to-cyan-900/20 flex items-center justify-center">
            <span className="text-xs text-muted-foreground bg-background/50 px-2 py-1 rounded">
              🎬 Video BG Active
            </span>
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 h-full overflow-y-auto p-4">
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Avatar */}
            <DecoratedAvatar
              url={profile.avatar_url}
              name={profile.display_name}
              decoration={profile.avatar_decoration}
              size="md"
            />

            {/* Name */}
            <AnimatedName
              name={profile.display_name}
              decoration={profile.name_decoration}
              className="text-xl"
              style={profile.font_color ? { color: profile.font_color } : undefined}
            />

            {/* Bio */}
            {profile.bio && (
              <p 
                className="text-sm text-muted-foreground max-w-xs"
                style={profile.bio_font_color ? { color: profile.bio_font_color } : undefined}
              >
                {profile.bio}
              </p>
            )}

            {/* Music Indicator */}
            {(profile.music_url || profile.use_video_audio) && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="animate-pulse">🎵</span>
                <span>Music enabled</span>
              </div>
            )}

            {/* Links Preview */}
            <div className="w-full space-y-2 mt-4">
              {links.filter(l => l.is_active).slice(0, 4).map((link) => (
                <div key={link.id} className="transform scale-90 origin-center pointer-events-none">
                  <SocialLink
                    platform={link.platform}
                    url={link.url}
                    label={link.label || undefined}
                    theme={theme}
                  />
                </div>
              ))}
              {links.filter(l => l.is_active).length > 4 && (
                <p className="text-xs text-muted-foreground text-center">
                  +{links.filter(l => l.is_active).length - 4} more links
                </p>
              )}
              {links.filter(l => l.is_active).length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No active links
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Preview Info */}
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="px-2 py-1 bg-secondary rounded">{profile.theme}</span>
        {profile.name_decoration && profile.name_decoration !== 'none' && (
          <span className="px-2 py-1 bg-secondary rounded">{profile.name_decoration}</span>
        )}
        {profile.avatar_decoration && profile.avatar_decoration !== 'none' && (
          <span className="px-2 py-1 bg-secondary rounded">{profile.avatar_decoration}</span>
        )}
        {profile.font_family !== 'default' && (
          <span className="px-2 py-1 bg-secondary rounded">{profile.font_family}</span>
        )}
      </div>
    </div>
  );
};

export default LivePreview;