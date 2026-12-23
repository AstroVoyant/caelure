import { Profile, SocialLink as SocialLinkType, FontFamily } from '@/types/database';
import AnimatedName from '@/components/AnimatedName';
import DecoratedAvatar from '@/components/DecoratedAvatar';
import SocialLink from '@/components/SocialLink';
import { useCustomFont } from '@/hooks/useCustomFont';
import { Video, Music } from 'lucide-react';

interface LivePreviewProps {
  profile: Profile;
  links: SocialLinkType[];
}

const LivePreview = ({ profile, links }: LivePreviewProps) => {
  const theme = profile.theme || 'void';
  const themeClass = `theme-${theme}`;
  const fontFamily = profile.font_family || 'default';

  // Use the custom font hook for dynamic loading
  const { fontLoaded, fontFamily: loadedFontFamily } = useCustomFont(
    fontFamily === 'custom' ? profile.custom_font_url : null
  );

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

  const customFontStyle = fontFamily === 'custom' && fontLoaded && loadedFontFamily
    ? ({ fontFamily: `"${loadedFontFamily}", sans-serif`, "--mx-font": `"${loadedFontFamily}"` } as React.CSSProperties)
    : {};

  const getBackgroundStyle = () => {
    if (profile.image_background_url) {
      return { 
        backgroundImage: `url(${profile.image_background_url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      };
    }
    return {};
  };

  const activeLinks = links.filter(link => link.is_active);
  const displayLinks = activeLinks.slice(0, 4);
  const remainingCount = activeLinks.length - 4;

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-3 border-b border-border/50 flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">Live Preview</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-destructive/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
      </div>
      
      {/* Phone Frame */}
      <div 
        className={`relative aspect-[9/16] w-full max-h-[500px] ${themeClass} ${getFontClass(fontFamily)} ${"--mx-font" in customFontStyle ? "mx-font-scope" : ""} overflow-hidden`}
        style={{ ...getBackgroundStyle(), ...customFontStyle }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
        
        {/* Content */}
        <div className="relative z-10 p-4 flex flex-col items-center justify-start h-full overflow-y-auto">
          <div className="flex flex-col items-center text-center mb-4">
            <div className="mb-3 scale-75">
              <DecoratedAvatar
                url={profile.avatar_url}
                name={profile.display_name}
                decoration={profile.avatar_decoration}
              />
            </div>
            
            <AnimatedName 
              name={profile.display_name}
              decoration={profile.name_decoration}
              className="text-sm mb-1"
              style={profile.font_color ? { color: profile.font_color } : undefined}
            />

            {profile.bio && (
              <p 
                className="text-xs text-muted-foreground max-w-[180px] leading-relaxed line-clamp-2"
                style={profile.bio_font_color ? { color: profile.bio_font_color } : undefined}
              >
                {profile.bio}
              </p>
            )}
          </div>

          {/* Links */}
          <div className="w-full space-y-2">
            {displayLinks.map((link) => (
              <div key={link.id} className="transform scale-90 origin-center pointer-events-none">
                <SocialLink
                  platform={link.platform}
                  url={link.url}
                  label={link.label || undefined}
                  theme={theme}
                />
              </div>
            ))}
            {remainingCount > 0 && (
              <div className="text-center text-xs text-muted-foreground">
                +{remainingCount} more link{remainingCount > 1 ? 's' : ''}
              </div>
            )}
          </div>

          {/* Indicators */}
          <div className="mt-auto pt-4 flex gap-3 text-muted-foreground">
            {profile.video_background_url && (
              <div className="flex items-center gap-1 text-xs">
                <Video className="h-3 w-3" />
                <span>Video</span>
              </div>
            )}
            {profile.music_url && (
              <div className="flex items-center gap-1 text-xs">
                <Music className="h-3 w-3" />
                <span>Music</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview Meta */}
      <div className="p-3 border-t border-border/50 space-y-1">
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="px-2 py-0.5 rounded-sm bg-secondary/50">Theme: {theme}</span>
          {profile.name_decoration && profile.name_decoration !== 'none' && (
            <span className="px-2 py-0.5 rounded-sm bg-secondary/50">Name: {profile.name_decoration}</span>
          )}
          {profile.avatar_decoration && profile.avatar_decoration !== 'none' && (
            <span className="px-2 py-0.5 rounded-sm bg-secondary/50">Avatar: {profile.avatar_decoration}</span>
          )}
          {fontFamily !== 'default' && (
            <span className="px-2 py-0.5 rounded-sm bg-secondary/50">Font: {fontFamily}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default LivePreview;