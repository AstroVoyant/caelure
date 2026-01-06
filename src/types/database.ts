export type LinkTheme = 'void' | 'minimalist' | 'neon' | 'gradient' | 'cyberpunk' | 'pastel' | 'ocean' | 'sunset' | 'forest' | 'retro' | 'vaporwave' | 'aurora';
export type NameDecoration = 'none' | 'sparkle' | 'fire' | 'rainbow' | 'glitch' | 'crown' | 'verified' | 'wave' | 'typewriter' | 'neon-flicker' | 'bounce' | 'shake' | 'fade-in' | 'slide-up' | 'rotate-3d' | 'gradient-shift' | 'outline' | 'shadow-pop' | 'letter-space' | 'blur-focus' | 'cyber' | 'matrix' | 'hologram' | 'electric' | 'plasma';
export type AvatarDecoration = 'none' | 'glow' | 'ring' | 'hearts' | 'stars' | 'lightning' | 'crown' | 'fire-ring' | 'rainbow-ring' | 'pulse' | 'snowflakes' | 'bubbles' | 'music-notes' | 'hexagon' | 'diamond' | 'orbit' | 'glitch-border' | 'neon-border' | 'particle-ring' | 'cyber-ring' | 'plasma-ring' | 'hologram-ring' | 'electric-arc' | 'autumn-leaves' | 'spring-blossoms' | 'summer-sun' | 'winter-frost' | 'animated-border' | 'sparkle-trail' | 'galaxy-ring';
export type LinkCardStyle = 'default' | 'rounded' | 'pill' | 'outlined' | 'gradient' | 'glass' | 'neon-glow' | 'minimal';
export type FontFamily = 'default' | 'serif' | 'mono' | 'cursive' | 'display' | 'retro' | 'elegant' | 'bold' | 'minimal' | 'custom';
export type UserTier = 'free' | 'premium' | 'premium_plus' | 'owner';
export type AppRole = 'owner' | 'admin' | 'moderator' | 'platform_moderator';
export type CursorStyle = 'default' | 'crosshair' | 'pointer' | 'sparkle' | 'circle' | 'dot' | 'trail';
export type PageEffect = 'none' | 'snow' | 'rain' | 'confetti' | 'particles' | 'fireflies' | 'stars' | 'bubbles';
export interface Profile {
  id: string;
  user_id: string;
  display_name: string;
  username: string | null;
  bio: string | null;
  avatar_url: string | null;
  video_background_url: string | null;
  music_url: string | null;
  theme: LinkTheme;
  name_decoration: NameDecoration | null;
  avatar_decoration: AvatarDecoration | null;
  image_background_url: string | null;
  use_video_audio: boolean;
  font_family: FontFamily;
  custom_font_url: string | null;
  font_color: string | null;
  bio_font_color: string | null;
  custom_gradient: string | null;
  is_template_public: boolean;
  onboarding_completed: boolean;
  tier: UserTier;
  link_card_style: LinkCardStyle;
  greeting_message: string | null;
  greeting_enabled: boolean;
  custom_cursor: CursorStyle;
  page_effect: PageEffect;
  created_at: string;
  updated_at: string;
}

export interface Badge {
  id: string;
  name: string;
  display_name: string;
  icon: string;
  color: string;
  description: string | null;
  created_at: string;
}

export interface ProfileBadge {
  id: string;
  profile_id: string;
  badge_id: string;
  awarded_at: string;
  awarded_by: string | null;
}

export interface ProfileTemplate {
  id: string;
  profile_id: string;
  name: string;
  description: string | null;
  theme: string;
  name_decoration: string | null;
  avatar_decoration: string | null;
  font_family: string;
  font_color: string | null;
  bio_font_color: string | null;
  video_background_url: string | null;
  image_background_url: string | null;
  music_url: string | null;
  use_video_audio: boolean;
  uses_count: number;
  created_at: string;
  updated_at: string;
}

export interface SocialLink {
  id: string;
  profile_id: string;
  platform: string;
  url: string;
  label: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LinkClick {
  id: string;
  link_id: string;
  clicked_at: string;
  user_agent: string | null;
  referrer: string | null;
}

export interface ProfileView {
  id: string;
  profile_id: string;
  viewed_at: string;
  user_agent: string | null;
  referrer: string | null;
}

export interface Report {
  id: string;
  profile_id: string;
  reporter_email: string;
  reason: string;
  description: string | null;
  status: string;
  resolution_notes: string | null;
  resolved_at: string | null;
  created_at: string;
}

// Link card style tiers
export const LINK_CARD_STYLE_TIERS: Record<string, 'free' | 'premium' | 'premium_plus'> = {
  default: 'free',
  rounded: 'free',
  pill: 'free',
  outlined: 'premium',
  gradient: 'premium',
  glass: 'premium',
  'neon-glow': 'premium_plus',
  minimal: 'premium_plus',
};

// Tier limits configuration
export const TIER_LIMITS = {
  free: {
    maxLinks: 5,
    hideVoidBranding: false,
    customHtmlTitle: false,
    advancedAnalytics: false,
    premiumBadge: false,
    prioritySupport: false,
    extraGradients: false,
    linkCardStyles: ['default', 'rounded', 'pill'],
  },
  premium: {
    maxLinks: 20,
    hideVoidBranding: true,
    customHtmlTitle: true,
    advancedAnalytics: true,
    premiumBadge: true,
    prioritySupport: true,
    extraGradients: true,
    linkCardStyles: ['default', 'rounded', 'pill', 'outlined', 'gradient', 'glass'],
  },
  premium_plus: {
    maxLinks: Infinity,
    hideVoidBranding: true,
    customHtmlTitle: true,
    advancedAnalytics: true,
    premiumBadge: true,
    prioritySupport: true,
    extraGradients: true,
    customTag: true,
    customLayout: true,
    htmlTitleAnimation: true,
    premiumPlusBadge: true,
    linkCardStyles: ['default', 'rounded', 'pill', 'outlined', 'gradient', 'glass', 'neon-glow', 'minimal'],
  },
  owner: {
    maxLinks: Infinity,
    hideVoidBranding: true,
    customHtmlTitle: true,
    advancedAnalytics: true,
    premiumBadge: true,
    prioritySupport: true,
    extraGradients: true,
    customTag: true,
    customLayout: true,
    htmlTitleAnimation: true,
    ownerBadge: true,
    adminPowers: true,
    linkCardStyles: ['default', 'rounded', 'pill', 'outlined', 'gradient', 'glass', 'neon-glow', 'minimal'],
  },
} as const;
