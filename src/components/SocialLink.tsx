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
import { LinkTheme } from '@/types/database';
import type { LinkCardStyle } from '@/components/admin/LinkCardStyleSelector';
import { sanitizeUrl } from '@/lib/validators';
import '@/components/maison/maison-motion.css';

interface SocialLinkProps {
  platform: string;
  url: string;
  label?: string | undefined;
  customIcon?: LucideIcon | undefined;
  theme?: LinkTheme | undefined;
  cardStyle?: LinkCardStyle | undefined;
  onClick?: (() => void) | undefined;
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
  pinterest: { 
    icon: Globe, 
    gradient: 'from-[#E60023]/20 to-[#E60023]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(230,0,35,0.3)]'
  },
  patreon: { 
    icon: Globe, 
    gradient: 'from-[#FF424D]/20 to-[#FF424D]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,66,77,0.3)]'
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
  tiktok: { 
    icon: Music, 
    gradient: 'from-foreground/10 to-foreground/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
  },
  snapchat: { 
    icon: MessageCircle, 
    gradient: 'from-[#FFFC00]/20 to-[#FFFC00]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,252,0,0.3)]'
  },
  reddit: { 
    icon: MessageCircle, 
    gradient: 'from-[#FF4500]/20 to-[#FF4500]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,69,0,0.3)]'
  },
  telegram: { 
    icon: MessageCircle, 
    gradient: 'from-[#0088cc]/20 to-[#0088cc]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(0,136,204,0.3)]'
  },
  whatsapp: { 
    icon: MessageCircle, 
    gradient: 'from-[#25D366]/20 to-[#25D366]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(37,211,102,0.3)]'
  },
  medium: { 
    icon: Globe, 
    gradient: 'from-foreground/10 to-foreground/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
  },
  substack: { 
    icon: Mail, 
    gradient: 'from-[#FF6719]/20 to-[#FF6719]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,103,25,0.3)]'
  },
  behance: { 
    icon: Globe, 
    gradient: 'from-[#1769FF]/20 to-[#1769FF]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(23,105,255,0.3)]'
  },
  dribbble: { 
    icon: Globe, 
    gradient: 'from-[#EA4C89]/20 to-[#EA4C89]/5',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(234,76,137,0.3)]'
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
  other: { 
    icon: ExternalLink, 
    gradient: 'from-muted to-muted/50',
    hoverGlow: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]'
  },
};

const getMinimalistStyles = () => ({
  card: 'bg-card border border-border rounded-xl',
  icon: 'bg-muted',
  hover: 'hover:bg-muted/80',
});

const getNeonStyles = () => ({
  card: 'bg-background/50 border border-[hsl(330,100%,60%,0.3)] rounded-xl',
  icon: 'bg-[hsl(330,100%,60%,0.2)]',
  hover: 'hover:border-[hsl(330,100%,60%,0.6)] hover:shadow-[0_0_30px_hsl(330,100%,60%,0.4)]',
});

const getGradientStyles = () => ({
  card: 'bg-gradient-to-r from-purple-900/30 via-pink-900/20 to-orange-900/20 border border-purple-500/30 rounded-xl',
  icon: 'bg-purple-500/20',
  hover: 'hover:from-purple-900/40 hover:via-pink-900/30 hover:to-orange-900/30',
});

const getCardStyleClasses = (cardStyle: LinkCardStyle): string => {
  switch (cardStyle) {
    case 'engraved': return 'mx-engraved';
    case 'ivory-plate': return 'mx-plate-ivory';
    case 'noir-plate': return 'mx-plate-noir';
    case 'gilded': return 'mx-gilded-card mxp-gilded';
    case 'rounded':
      return 'rounded-xl border border-border/50 bg-secondary/60';
    case 'pill':
      return 'rounded-full border border-border/50 bg-secondary/60';
    case 'outlined':
      return 'rounded-lg border-2 border-primary/50 bg-transparent hover:border-primary';
    case 'gradient':
      return 'rounded-lg bg-gradient-to-r from-primary/20 via-accent/20 to-primary/10 border border-primary/20';
    case 'glass':
      return 'rounded-lg bg-white/5 backdrop-blur-md border border-white/10';
    case 'neon':
      return 'rounded-lg bg-secondary/50 border border-primary shadow-[0_0_15px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_25px_hsl(var(--primary)/0.6)]';
    case 'minimal':
      return 'rounded-none border-b border-foreground/20 bg-transparent hover:border-foreground/40';
    case 'shadow':
      return 'rounded-lg bg-secondary shadow-xl shadow-black/30 border-0';
    case 'bordered':
      return 'rounded-lg bg-secondary/50 border-4 border-primary/30 hover:border-primary/50';
    case 'brutalist':
      return 'rounded-none border-2 border-foreground/60 bg-foreground/5 shadow-[3px_3px_0_hsl(var(--foreground)/0.3)] hover:shadow-[5px_5px_0_hsl(var(--foreground)/0.4)]';
    case 'neumorphic':
      return 'rounded-xl bg-secondary border-0 shadow-[inset_2px_2px_4px_hsl(var(--background)),inset_-2px_-2px_4px_hsl(var(--muted))]';
    case 'frosted':
      return 'rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-[0_8px_32px_hsl(var(--primary)/0.1)]';
    case 'retro-box':
      return 'rounded-none bg-amber-900/10 border-2 border-amber-500/40 shadow-[4px_4px_0_hsl(30,100%,50%,0.2)]';
    default:
      return 'rounded-lg border border-border/30 bg-secondary/50';
  }
};

const SocialLink = ({ platform, url, label, customIcon, theme = 'void', cardStyle = 'default', onClick }: SocialLinkProps) => {
  const config = platformConfig[platform.toLowerCase()] || platformConfig["other"];
  if (!config) return null;
  const Icon = customIcon || config.icon;
  const displayLabel = label || platform.charAt(0).toUpperCase() + platform.slice(1);
  const safeUrl = sanitizeUrl(url);

  const handleClick = (e: React.MouseEvent) => {
    if (!safeUrl) {
      e.preventDefault();
      return;
    }
    if (onClick) {
      onClick();
    }
  };

  // Theme-specific styling
  if (theme === 'minimalist') {
    const styles = getMinimalistStyles();
    return (
      <a
        href={safeUrl || '#'}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`
          group flex items-center gap-4 p-4 transition-all duration-200
          ${styles.card} ${styles.hover}
        `}
      >
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${styles.icon}`}>
          <Icon className="h-6 w-6 text-foreground" />
        </div>
        <span className="flex-1 font-medium text-foreground text-lg">{displayLabel}</span>
        <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </a>
    );
  }

  if (theme === 'neon') {
    const styles = getNeonStyles();
    return (
      <a
        href={safeUrl || '#'}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`
          group flex items-center gap-4 p-4 transition-all duration-300
          ${styles.card} ${styles.hover}
        `}
      >
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${styles.icon} border border-[hsl(330,100%,60%,0.3)]`}>
          <Icon className="h-6 w-6 text-[hsl(330,100%,70%)]" />
        </div>
        <span className="flex-1 font-medium text-foreground text-lg">{displayLabel}</span>
        <ExternalLink className="h-5 w-5 text-[hsl(180,100%,50%)] opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1" />
      </a>
    );
  }

  if (theme === 'gradient') {
    const styles = getGradientStyles();
    return (
      <a
        href={safeUrl || '#'}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`
          group flex items-center gap-4 p-4 transition-all duration-300
          ${styles.card} ${styles.hover}
        `}
      >
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${styles.icon} border border-purple-500/30`}>
          <Icon className="h-6 w-6 text-purple-300" />
        </div>
        <span className="flex-1 font-medium text-foreground text-lg">{displayLabel}</span>
        <ExternalLink className="h-5 w-5 text-pink-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1" />
      </a>
    );
  }

  // Apply card style with theme
  const cardStyleClasses = getCardStyleClasses(cardStyle);

  // Default void theme with animations and card style
  return (
    <a
      href={safeUrl || '#'}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`
        social-link group flex items-center gap-4 p-4
        ${cardStyle === 'platform' ? `bg-gradient-to-r ${config.gradient}` : cardStyle === 'default' ? 'bg-gradient-to-r from-foreground/[0.07] to-foreground/[0.03]' : ''}
        ${cardStyleClasses}
        ${cardStyle === 'platform' ? config.hoverGlow : ''}
        animate-link-card
      `}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50 text-foreground transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-secondary">
        <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
      </div>
      <span className="flex-1 font-medium text-foreground text-lg transition-all duration-300 group-hover:translate-x-1">{displayLabel}</span>
      <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 group-hover:rotate-12" />
    </a>
  );
};

export default SocialLink;
