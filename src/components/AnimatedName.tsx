import type { NameDecoration } from '@/types/database';
import '@/components/maison/maison-motion.css';

interface AnimatedNameProps {
  name: string;
  decoration?: NameDecoration | null | undefined;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
}

/**
 * Luxury-only name decorations. All gamified/neon/emoji effects have been
 * replaced with editorial typographic treatments that honor the brand.
 */
const AnimatedName = ({ name, decoration = 'none', className = '', style }: AnimatedNameProps) => {
  const base = `font-display text-3xl font-medium text-foreground flex items-center justify-center tracking-tight ${className}`;

  if (decoration === 'foil') {
    return <h1 className={`${base} mxp-foil`} style={{ ...style, WebkitTextFillColor: 'transparent' }}>{name}</h1>;
  }

  // Hairline outline (was: outline) — couture editorial
  if (decoration === 'outline') {
    return (
      <h1
        className={base}
        style={{
          ...style,
          WebkitTextStroke: '0.6px hsl(var(--foreground))',
          color: 'transparent',
        }}
      >
        {name}
      </h1>
    );
  }

  // Spaced — gallery-wall lettering
  if (decoration === 'letter-space') {
    return (
      <h1 className={`${base} uppercase`} style={{ ...style, letterSpacing: '0.42em' }}>
        {name}
      </h1>
    );
  }

  // Inkline — editorial underline
  if (decoration === 'underline-wave') {
    return (
      <h1 className={base} style={style}>
        <span className="relative">
          {name}
          <span
            className="absolute left-0 right-0 -bottom-1.5 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--foreground)/0.7), transparent)' }}
          />
        </span>
      </h1>
    );
  }

  // Tonal gradient — quiet champagne wash
  if (decoration === 'gradient-shift') {
    return (
      <h1
        className={base}
        style={{
          ...style,
          backgroundImage: 'linear-gradient(110deg, #f5f0e6 0%, #9C7E4E 45%, #f5f0e6 90%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        {name}
      </h1>
    );
  }

  // Embossed — paper relief
  if (decoration === 'shadow-pop') {
    return (
      <h1
        className={base}
        style={{
          ...style,
          textShadow: '0 1px 0 rgba(255,255,255,0.06), 0 2px 12px rgba(0,0,0,0.5)',
        }}
      >
        {name}
      </h1>
    );
  }

  // Soft focus — atelier blur reveal
  if (decoration === 'blur-focus') {
    return (
      <h1 className={`${base} animate-fade-in`} style={{ ...style, filter: 'drop-shadow(0 0 18px hsl(var(--foreground)/0.18))' }}>
        {name}
      </h1>
    );
  }

  // Imprint — fine letterpress cursor
  if (decoration === 'typewriter') {
    return (
      <h1 className={base} style={style}>
        <span className="inline-block border-r border-foreground/60 pr-1">{name}</span>
      </h1>
    );
  }

  // Frost — cool moonlight tint
  if (decoration === 'frost') {
    return (
      <h1
        className={base}
        style={{ ...style, color: '#e8eef5', textShadow: '0 0 18px rgba(200,220,240,0.25)' }}
      >
        {name}
      </h1>
    );
  }

  // Couronne — a single fine bullet mark, no emoji
  if (decoration === 'crown') {
    return (
      <h1 className={base} style={style}>
        <span className="mr-3 text-foreground/60" style={{ fontSize: '0.6em' }}>✦</span>
        {name}
        <span className="ml-3 text-foreground/60" style={{ fontSize: '0.6em' }}>✦</span>
      </h1>
    );
  }

  // Gilded — single champagne accent mark
  if (decoration === 'sparkle') {
    return (
      <h1 className={base} style={style}>
        {name}
        <span className="ml-3" style={{ color: '#9C7E4E', fontSize: '0.55em' }}>◆</span>
      </h1>
    );
  }

  // Iridescent — restrained mother-of-pearl
  if (decoration === 'hologram') {
    return (
      <h1
        className={base}
        style={{
          ...style,
          backgroundImage: 'linear-gradient(120deg, #e8eef5 0%, #9C7E4E 40%, #e8d5e0 70%, #e8eef5 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        {name}
      </h1>
    );
  }

  // Atelier 3D — subtle tilt on hover
  if (decoration === 'rotate-3d') {
    return (
      <h1
        className={`${base} transition-transform duration-700 hover:[transform:perspective(600px)_rotateX(8deg)]`}
        style={style}
      >
        {name}
      </h1>
    );
  }

  // Rise / Fade — entrance only
  if (decoration === 'slide-up') {
    return <h1 className={`${base} animate-fade-in`} style={style}>{name}</h1>;
  }
  if (decoration === 'fade-in') {
    return <h1 className={`${base} animate-fade-in`} style={style}>{name}</h1>;
  }

  // Verified — quiet check mark, brand-tinted
  if (decoration === 'verified') {
    return (
      <h1 className={base} style={style}>
        {name}
        <span className="ml-2 text-foreground/70" style={{ fontSize: '0.55em' }}>✓</span>
      </h1>
    );
  }

  return <h1 className={base} style={style}>{name}</h1>;
};

export default AnimatedName;
