import { 
  Twitter, 
  Instagram, 
  Github, 
  Linkedin, 
  Youtube, 
  Globe, 
  Mail, 
  Music, 
  Twitch,
  Facebook,
  MessageCircle,
  ExternalLink,
  type LucideIcon
} from 'lucide-react';

interface SocialLinkProps {
  platform: string;
  url: string;
  label?: string;
  customIcon?: LucideIcon;
}

const platformConfig: Record<string, { icon: LucideIcon; gradient: string; hoverGlow: string }> = {
  twitter: { 
    icon: Twitter, 
    gradient: 'from-[#1DA1F2]/20 to-[#1DA1F2]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(29,161,242,0.3)]'
  },
  x: { 
    icon: Twitter, 
    gradient: 'from-foreground/10 to-foreground/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
  },
  instagram: { 
    icon: Instagram, 
    gradient: 'from-[#E4405F]/20 via-[#833AB4]/20 to-[#FCAF45]/10',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(228,64,95,0.3)]'
  },
  github: { 
    icon: Github, 
    gradient: 'from-foreground/10 to-foreground/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
  },
  linkedin: { 
    icon: Linkedin, 
    gradient: 'from-[#0A66C2]/20 to-[#0A66C2]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(10,102,194,0.3)]'
  },
  youtube: { 
    icon: Youtube, 
    gradient: 'from-[#FF0000]/20 to-[#FF0000]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,0,0,0.3)]'
  },
  spotify: { 
    icon: Music, 
    gradient: 'from-[#1DB954]/20 to-[#1DB954]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(29,185,84,0.3)]'
  },
  twitch: { 
    icon: Twitch, 
    gradient: 'from-[#9146FF]/20 to-[#9146FF]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(145,70,255,0.3)]'
  },
  facebook: { 
    icon: Facebook, 
    gradient: 'from-[#1877F2]/20 to-[#1877F2]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(24,119,242,0.3)]'
  },
  discord: { 
    icon: MessageCircle, 
    gradient: 'from-[#5865F2]/20 to-[#5865F2]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(88,101,242,0.3)]'
  },
  email: { 
    icon: Mail, 
    gradient: 'from-primary/20 to-primary/5',
    hoverGlow: 'hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]'
  },
  website: { 
    icon: Globe, 
    gradient: 'from-accent/20 to-accent/5',
    hoverGlow: 'hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)]'
  },
};

const SocialLink = ({ platform, url, label, customIcon }: SocialLinkProps) => {
  const config = platformConfig[platform.toLowerCase()] || {
    icon: ExternalLink,
    gradient: 'from-muted to-muted/50',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]'
  };
  
  const Icon = customIcon || config.icon;
  const displayLabel = label || platform.charAt(0).toUpperCase() + platform.slice(1);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        social-link glass-card group flex items-center gap-4 p-4
        bg-gradient-to-r ${config.gradient}
        ${config.hoverGlow}
        border border-border/30 hover:border-border/60
      `}
    >
      {/* Icon container */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50 text-foreground transition-all duration-300 group-hover:scale-110 group-hover:bg-secondary">
        <Icon className="h-6 w-6" />
      </div>

      {/* Label */}
      <span className="flex-1 font-medium text-foreground text-lg">
        {displayLabel}
      </span>

      {/* Arrow indicator */}
      <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1" />
    </a>
  );
};

export default SocialLink;
