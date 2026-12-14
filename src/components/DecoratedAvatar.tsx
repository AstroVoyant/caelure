import type { AvatarDecoration } from '@/types/database';
import '@/components/maison/maison-motion.css';

interface DecoratedAvatarProps {
  url?: string | null;
  name: string;
  decoration?: AvatarDecoration | null;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Luxury-only avatar decorations. All emoji/gamified effects have been
 * replaced with restrained editorial frames: bezels, halos, orbits.
 */
const DecoratedAvatar = ({ url, name, decoration = 'none', size = 'lg' }: DecoratedAvatarProps) => {
  const sizeClasses = {
    sm: 'h-16 w-16',
    md: 'h-24 w-24',
    lg: 'h-32 w-32',
  };

  const champagne = '#9C7E4E';
  const platinum = 'rgba(232, 238, 245, 0.55)';

  const getDecorationElement = () => {
    switch (decoration) {
      // Bezel — fine platinum ring
      case 'ring':
        return (
          <div
            className="absolute -inset-[6px] rounded-full"
            style={{ border: `1px solid ${platinum}` }}
          />
        );

      case 'gilded-ring':
        return <div className="mxp-gilded absolute -inset-[7px] rounded-full" style={{ boxShadow: `0 0 0 1px ${champagne}33` }} />;

      // Halo — soft champagne aura
      case 'glow':
        return (
          <div
            className="absolute -inset-3 rounded-full blur-xl opacity-60"
            style={{ background: `radial-gradient(circle, ${champagne}33 0%, transparent 70%)` }}
          />
        );

      // Breath — quiet pulse
      case 'pulse':
        return (
          <div
            className="absolute -inset-2 rounded-full animate-pulse"
            style={{ border: `1px solid ${platinum}`, opacity: 0.4 }}
          />
        );

      // Facet — hexagonal frame
      case 'hexagon':
        return (
          <div
            className="absolute -inset-[7px]"
            style={{
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              background: `linear-gradient(135deg, ${champagne}, transparent)`,
              opacity: 0.5,
            }}
          />
        );

      // Diamond — rotated bezel
      case 'diamond':
        return (
          <div
            className="absolute -inset-3"
            style={{
              transform: 'rotate(45deg)',
              border: `1px solid ${champagne}`,
              opacity: 0.45,
            }}
          />
        );

      // Frost — cool moonlit ring
      case 'frost-ring':
        return (
          <div
            className="absolute -inset-[6px] rounded-full"
            style={{
              border: '1px solid rgba(200, 220, 240, 0.5)',
              boxShadow: '0 0 24px rgba(200, 220, 240, 0.15)',
            }}
          />
        );

      // Sakura — soft rose halo (no emoji)
      case 'sakura-petals':
        return (
          <div
            className="absolute -inset-3 rounded-full blur-lg opacity-50"
            style={{ background: 'radial-gradient(circle, rgba(232, 213, 224, 0.6), transparent 70%)' }}
          />
        );

      // Orbit — single fine traced ring
      case 'orbit':
        return (
          <div
            className="absolute -inset-3 rounded-full animate-spin-slow"
            style={{
              border: '1px dashed rgba(232, 238, 245, 0.25)',
              borderTopColor: champagne,
            }}
          />
        );

      // Couronne — double hairline crown
      case 'crown':
        return (
          <>
            <div className="absolute -inset-[5px] rounded-full" style={{ border: `1px solid ${champagne}` }} />
            <div className="absolute -inset-[10px] rounded-full" style={{ border: `1px solid ${champagne}55` }} />
          </>
        );

      // Dust — orbiting gilded particles
      case 'particle-ring':
        return (
          <div className="absolute -inset-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="absolute w-1 h-1 rounded-full animate-orbit"
                style={{
                  top: '50%',
                  left: '50%',
                  background: champagne,
                  transformOrigin: '0 0',
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: '6s',
                  opacity: 0.6,
                }}
              />
            ))}
          </div>
        );

      // Iridescent — mother-of-pearl gradient ring
      case 'hologram-ring':
        return (
          <div
            className="absolute -inset-[6px] rounded-full"
            style={{
              padding: '1px',
              background:
                'conic-gradient(from 0deg, #e8eef5, #9C7E4E, #e8d5e0, #c8d4e0, #e8eef5)',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              opacity: 0.55,
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {getDecorationElement()}
      <div className={`relative ${sizeClasses[size]} rounded-full overflow-hidden`} style={{ border: '1px solid hsl(var(--border))' }}>
        {url ? (
          <img src={url} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full bg-secondary flex items-center justify-center">
            <span className="text-4xl font-display font-medium text-foreground/80">
              {name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DecoratedAvatar;
