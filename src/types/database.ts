export type LinkTheme = 'void' | 'minimalist' | 'neon' | 'gradient';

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
  onboarding_completed: boolean;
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
