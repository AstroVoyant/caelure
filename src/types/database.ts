export type LinkTheme = 'void' | 'minimalist' | 'neon' | 'gradient' | 'cyberpunk' | 'pastel' | 'ocean' | 'sunset' | 'forest';
export type NameDecoration = 'none' | 'sparkle' | 'fire' | 'rainbow' | 'glitch' | 'crown' | 'verified' | 'wave' | 'typewriter' | 'neon-flicker' | 'bounce' | 'shake' | 'fade-in' | 'slide-up' | 'rotate-3d' | 'gradient-shift' | 'outline' | 'shadow-pop' | 'letter-space' | 'blur-focus';
export type AvatarDecoration = 'none' | 'glow' | 'ring' | 'hearts' | 'stars' | 'lightning' | 'crown' | 'fire-ring' | 'rainbow-ring' | 'pulse' | 'snowflakes' | 'bubbles' | 'music-notes' | 'hexagon' | 'diamond' | 'orbit' | 'glitch-border' | 'neon-border';
export type FontFamily = 'default' | 'serif' | 'mono' | 'cursive' | 'display' | 'retro' | 'elegant' | 'bold' | 'minimal' | 'custom';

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
  created_at: string;
  updated_at: string;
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
