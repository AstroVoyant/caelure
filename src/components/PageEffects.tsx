import { GoldDust } from '@/components/maison/MaisonMotion';

/**
 * Ambience — a quiet atmosphere behind a member's page.
 * Stored in the existing `page_effect` field. Anything unrecognised (older, retired values)
 * renders nothing, so no page ever breaks.
 */
export const AMBIENCES = ['gold-dust', 'light-sweep', 'film-grain', 'vignette'] as const;
export type Ambience = (typeof AMBIENCES)[number];

const grainSvg =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

interface PageEffectsProps {
  effect?: string | null;
}

const PageEffects = ({ effect }: PageEffectsProps) => {
  switch (effect) {
    case 'gold-dust':
      return (
        <div aria-hidden className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
          <GoldDust rgb="201,162,92" density={0.9} />
        </div>
      );
    case 'light-sweep':
      return <div aria-hidden className="mx-ambient-sweep fixed inset-0 z-[1] pointer-events-none overflow-hidden" />;
    case 'film-grain':
      return (
        <div
          aria-hidden
          className="fixed inset-0 z-[1] pointer-events-none"
          style={{ backgroundImage: grainSvg, backgroundSize: '160px 160px', opacity: 0.09, mixBlendMode: 'multiply' }}
        />
      );
    case 'vignette':
      return (
        <div
          aria-hidden
          className="fixed inset-0 z-[1] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 40%, transparent 52%, rgba(20,14,8,0.34) 100%)' }}
        />
      );
    default:
      return null;
  }
};

export default PageEffects;
