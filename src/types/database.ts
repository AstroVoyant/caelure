export type LinkTheme = 'void' | 'minimalist' | 'neon' | 'gradient' | 'cyberpunk' | 'pastel' | 'ocean' | 'sunset' | 'forest' | 'retro' | 'vaporwave' | 'aurora' | 'midnight' | 'sakura' | 'neon_city' | 'marble' | 'lavender' | 'ember' | 'obsidian' | 'ivory' | 'champagne';
export type NameDecoration = 'foil' | 'none' | 'sparkle' | 'fire' | 'rainbow' | 'glitch' | 'crown' | 'verified' | 'wave' | 'typewriter' | 'neon-flicker' | 'bounce' | 'shake' | 'fade-in' | 'slide-up' | 'rotate-3d' | 'gradient-shift' | 'outline' | 'shadow-pop' | 'letter-space' | 'blur-focus' | 'cyber' | 'matrix' | 'hologram' | 'electric' | 'plasma' | 'pulse-glow' | 'split-color' | 'underline-wave' | 'retro-shadow' | 'frost';
export type AvatarDecoration = 'gilded-ring' | 'none' | 'glow' | 'ring' | 'hearts' | 'stars' | 'lightning' | 'crown' | 'fire-ring' | 'rainbow-ring' | 'pulse' | 'snowflakes' | 'bubbles' | 'music-notes' | 'hexagon' | 'diamond' | 'orbit' | 'glitch-border' | 'neon-border' | 'particle-ring' | 'cyber-ring' | 'plasma-ring' | 'hologram-ring' | 'electric-arc' | 'sakura-petals' | 'pixel-border' | 'wave-ring' | 'ember-ring' | 'frost-ring';
export type FontFamily = 'default' | 'serif' | 'mono' | 'cursive' | 'display' | 'retro' | 'elegant' | 'bold' | 'minimal' | 'custom';
export type UserTier = 'free' | 'premium' | 'premium_plus' | 'owner';
export type UserType = 'artist' | 'gamer' | 'casual' | 'business';
export type AppRole = 'owner' | 'moderator' | 'platform_moderator' | 'admin' | 'artist';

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
  custom_cursor: string | null;
  page_effect: string | null;
  is_template_public: boolean;
  onboarding_completed: boolean;
  tier: UserTier;
  link_card_style: string | null;
  greeting_enabled: boolean;
  greeting_message: string | null;
  linked_artist_id: string | null;
  shop_banner_url: string | null;
  shop_description: string | null;
  shop_accent_color: string | null;
  shop_layout: 'grid' | 'list' | null;
  show_product_count: boolean;
  show_featured_first: boolean;
  user_type: UserType;
  current_atelier_id: string | null;
  preview_token: string;
  invite_only: boolean;
  allow_search_indexing: boolean;
  hide_view_counts: boolean;
  enquiries_enabled: boolean;
  enquiries_note: string | null;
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
  is_public: boolean;
  creator_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProfileBattle {
  id: string;
  profile_a_id: string;
  profile_b_id: string;
  votes_a: number;
  votes_b: number;
  status: string;
  created_at: string;
  ends_at: string;
  winner_id: string | null;
}

export interface BattleVote {
  id: string;
  battle_id: string;
  voter_identifier: string;
  voted_for: string;
  created_at: string;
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

export interface OrderNotification {
  id: string;
  order_id: string;
  seller_profile_id: string;
  notification_type: string;
  is_read: boolean;
  created_at: string;
}

export interface Artist {
  id: string;
  user_id: string | null;
  profile_id: string | null;
  artist_name: string;
  bio: string | null;
  avatar_url: string | null;
  subscription_price: number;
  currency: string;
  is_active: boolean;
  is_verified: boolean;
  total_subscribers: number;
  total_earnings: number;
  created_at: string;
  updated_at: string;
}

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
  },
  premium: {
    maxLinks: 20,
    hideVoidBranding: true,
    customHtmlTitle: true,
    advancedAnalytics: true,
    premiumBadge: true,
    prioritySupport: true,
    extraGradients: true,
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
  },
} as const;
