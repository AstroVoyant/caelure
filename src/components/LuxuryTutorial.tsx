import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import markAsset from '@/assets/caelure-mark.png.asset.json';

const FONT_DISPLAY = "'Instrument Serif', Georgia, serif";
const FONT_LABEL = "'Space Grotesk', sans-serif";
const FONT_BODY = "'DM Sans', sans-serif";

const STORAGE_KEY = 'elanor.tutorial.v1';

interface Chapter {
  numeral: string;
  label: string;
  title: string;
  body: string;
  glyph: 'mark' | 'links' | 'atelier' | 'showcase' | 'members' | 'threshold';
}

const CHAPTERS: Chapter[] = [
  {
    numeral: 'I',
    label: 'The Page',
    title: 'Your page is your calling card.',
    body: 'A single, considered address that gathers everything you wish to be known for. Share it once — it holds the rest.',
    glyph: 'mark',
  },
  {
    numeral: 'II',
    label: 'The Links',
    title: 'A curated arrangement, not a catalogue.',
    body: 'Add the destinations that matter. Reorder them with restraint. Fewer, better, in the order you would name them aloud.',
    glyph: 'links',
  },
  {
    numeral: 'III',
    label: 'The Atelier',
    title: 'Choose the room your visitors enter.',
    body: 'Each atelier is a complete environment — palette, paper, typography, and light. Change it whenever the mood turns.',
    glyph: 'atelier',
  },
  {
    numeral: 'IV',
    label: 'The Showcase',
    title: 'Discover the House, quietly.',
    body: 'Browse other members in the Showcase. Not a leaderboard — a room of well-set pages, arranged for looking.',
    glyph: 'showcase',
  },
  {
    numeral: 'V',
    label: 'Membership',
    title: 'By letter, not by checkout.',
    body: 'Everything essential is open. When you would like more, write to us. Admission is considered, never automated.',
    glyph: 'members',
  },
  {
    numeral: 'VI',
    label: 'The Threshold',
    title: 'The House withdraws.',
    body: 'From here it is yours. Return to this tour any time from the header.',
    glyph: 'threshold',
  },
];

const Glyph = ({ kind }: { kind: Chapter['glyph'] }) => {
  // Small, restrained SVG glyphs — line art in champagne. No emojis.
  const stroke = '#d4b787';
  switch (kind) {
    case 'links':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14">
          <g fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round">
            <rect x="10" y="16" width="44" height="6" rx="3" />
            <rect x="10" y="29" width="44" height="6" rx="3" opacity=".7" />
            <rect x="10" y="42" width="44" height="6" rx="3" opacity=".4" />
          </g>
        </svg>
      );
    case 'atelier':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14">
          <g fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round">
            <rect x="10" y="10" width="44" height="44" />
            <path d="M10 22 L54 22 M22 22 L22 54 M38 22 L38 40 L54 40" opacity=".6" />
          </g>
        </svg>
      );
    case 'showcase':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14">
          <g fill="none" stroke={stroke} strokeWidth="1">
            <rect x="8" y="14" width="20" height="26" opacity=".5" />
            <rect x="30" y="14" width="20" height="36" />
            <rect x="52" y="14" width="4" height="20" opacity=".3" />
          </g>
        </svg>
      );
    case 'members':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14">
          <g fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round">
            <rect x="10" y="14" width="44" height="34" rx="1" />
            <path d="M10 20 L32 34 L54 20" opacity=".6" />
            <path d="M22 42 L42 42" opacity=".4" />
          </g>
        </svg>
      );
    case 'threshold':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14">
          <g fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round">
            <path d="M14 54 V18 A18 18 0 0 1 50 18 V54" />
            <path d="M32 54 V26" opacity=".6" />
          </g>
        </svg>
      );
    case 'mark':
    default:
      return (
        <div className="relative inline-flex items-center justify-center h-14 w-14">
          <span
            aria-hidden
            className="absolute inset-[-25%] rounded-full blur-xl opacity-70"
            style={{ background: 'radial-gradient(closest-side, rgba(220,196,140,.3), transparent 70%)' }}
          />
          <span
            aria-hidden
            className="absolute inset-[-10%] rounded-full"
            style={{
              background:
                'radial-gradient(closest-side, hsl(38 40% 96%) 0%, hsl(38 42% 82%) 60%, transparent 100%)',
              boxShadow: 'inset 0 0 0 1px rgba(212,183,135,.55)',
            }}
          />
          <img src={markAsset.url} alt="" className="relative h-9 w-9 object-contain" />
        </div>
      );
  }
};

interface LuxuryTutorialProps {
  open: boolean;
  onClose: () => void;
}

const LuxuryTutorial = ({ open, onClose }: LuxuryTutorialProps) => {
  const [step, setStep] = useState(0);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    if (open) {
      setStep(0);
      requestAnimationFrame(() => setEntering(true));
    } else {
      setEntering(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') setStep((s) => Math.min(s + 1, CHAPTERS.length - 1));
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(s - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleClose = () => {
    setEntering(false);
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch {}
    setTimeout(onClose, 400);
  };

  if (!open) return null;
  const chapter = CHAPTERS[step];
  const isLast = step === CHAPTERS.length - 1;

  return createPortal(
    <div
      className={`fixed inset-0 z-[70] flex items-center justify-center px-4 py-8 transition-opacity duration-500 ${
        entering ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ fontFamily: FONT_BODY }}
      role="dialog"
      aria-modal="true"
      aria-label="Élanor Caelure — a brief tour"
    >
      {/* Scrim */}
      <div
        className="absolute inset-0 bg-[#050505]/85 backdrop-blur-md"
        onClick={handleClose}
        aria-hidden
      />

      {/* Ambient halo */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(212,183,135,0.12) 0%, transparent 55%), radial-gradient(ellipse at 80% 100%, rgba(212,183,135,0.06) 0%, transparent 60%)',
        }}
      />

      <div
        className={`relative w-full max-w-2xl border border-[#d4b787]/20 bg-[#0d0c0b]/85 backdrop-blur-xl transition-all duration-700 ${
          entering ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        {/* Hairline top */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d4b787]/60 to-transparent" />

        <div className="px-8 sm:px-12 py-10 sm:py-14">
          {/* Chapter rail */}
          <div className="flex items-center justify-center gap-3 mb-10">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.numeral}
                aria-label={`Chapter ${c.numeral} — ${c.label}`}
                onClick={() => setStep(i)}
                className={`h-px transition-all duration-500 ${
                  i === step
                    ? 'w-10 bg-[#d4b787]'
                    : i < step
                    ? 'w-8 bg-[#d4b787]/60'
                    : 'w-5 bg-[#efe8d8]/15 hover:bg-[#efe8d8]/30'
                }`}
              />
            ))}
          </div>

          {/* Content — keyed so each chapter reveals on change */}
          <div key={step} className="flex flex-col items-center text-center lux-veil">
            <div className="mb-6 lux-gleam">
              <Glyph kind={chapter.glyph} />
            </div>

            <span
              className="text-[10px] uppercase tracking-[0.5em] text-[#d4b787]/75"
              style={{ fontFamily: FONT_LABEL }}
            >
              Chapter {chapter.numeral} · {chapter.label}
            </span>

            <h2
              className="mt-5 text-3xl sm:text-4xl font-normal text-[#efe8d8] leading-[1.1] tracking-tight max-w-xl"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              {chapter.title}
            </h2>

            <p
              className="mt-5 text-[#efe8d8]/60 italic max-w-md leading-relaxed"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              {chapter.body}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-[#d4b787]/10">
            <button
              onClick={() => setStep((s) => Math.max(s - 1, 0))}
              disabled={step === 0}
              className="text-[11px] uppercase tracking-[0.3em] text-[#efe8d8]/50 hover:text-[#d4b787] transition-colors disabled:opacity-20 disabled:pointer-events-none"
              style={{ fontFamily: FONT_LABEL }}
            >
              ← Prior
            </button>

            <span
              className="text-[10px] uppercase tracking-[0.45em] text-[#efe8d8]/35"
              style={{ fontFamily: FONT_LABEL }}
            >
              {String(step + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}
            </span>

            {!isLast ? (
              <button
                onClick={() => setStep((s) => Math.min(s + 1, CHAPTERS.length - 1))}
                className="text-[11px] uppercase tracking-[0.3em] text-[#d4b787] hover:text-[#efe8d8] transition-colors"
                style={{ fontFamily: FONT_LABEL }}
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleClose}
                className="px-6 py-2.5 border border-[#d4b787]/50 text-[#d4b787] rounded-full text-[11px] uppercase tracking-[0.3em] hover:bg-[#d4b787] hover:text-[#0a0a0a] transition-colors"
                style={{ fontFamily: FONT_LABEL }}
              >
                Enter
              </button>
            )}
          </div>
        </div>

        {/* Hairline bottom */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d4b787]/40 to-transparent" />
      </div>

      {/* Discreet skip */}
      <button
        onClick={handleClose}
        className="absolute top-6 right-6 text-[10px] uppercase tracking-[0.4em] text-[#efe8d8]/35 hover:text-[#d4b787] transition-colors"
        style={{ fontFamily: FONT_LABEL }}
      >
        Close
      </button>
    </div>,
    document.body,
  );
};

export const hasSeenTutorial = () => {
  try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch { return false; }
};

export const resetTutorial = () => {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
};

export default LuxuryTutorial;
