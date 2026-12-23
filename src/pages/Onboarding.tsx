import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import ThemeSelector from '@/components/admin/ThemeSelector';
import type { LinkTheme } from '@/types/database';
import markAsset from '@/assets/caelure-mark.png';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import LuxLoader from '@/components/LuxLoader';
import { toast } from '@/hooks/use-toast';

const FONT_DISPLAY = "'Instrument Serif', Georgia, serif";
const FONT_BODY = "'Work Sans', sans-serif";
const FONT_LABEL = "'Space Grotesk', sans-serif";

type StepKind = 'prelude' | 'tutorial' | 'name' | 'bio' | 'atelier' | 'threshold';

interface Step {
  chapter: string;
  label: string;
  title: string;
  note: string;
  kind: StepKind;
  visual?: 'ateliers' | 'page' | 'sounds' | 'shop' | 'discretion';
}

const STEPS: Step[] = [
  {
    chapter: 'Prelude',
    label: 'Welcome',
    title: 'You have been received.',
    note: 'Caelure is a quiet House. Nothing here shouts. Take a moment — the tour is unhurried.',
    kind: 'prelude',
  },
  {
    chapter: 'I',
    label: 'The Ateliers',
    title: 'Rooms, not templates.',
    note: 'Each atelier is a complete environment — its palette, its paper, its light. Choose one, or change rooms whenever the mood turns.',
    kind: 'tutorial',
    visual: 'ateliers',
  },
  {
    chapter: 'II',
    label: 'Your Page',
    title: 'A single, considered page.',
    note: 'Links, words, images — arranged as an editorial spread. No feed, no metrics on display. Only what you wish to be seen.',
    kind: 'tutorial',
    visual: 'page',
  },
  {
    chapter: 'III',
    label: 'Sounds',
    title: 'A soundtrack, at a whisper.',
    note: 'Attach a piece from the House library, or a work of your own. It plays softly, respects the visitor, and can always be stilled.',
    kind: 'tutorial',
    visual: 'sounds',
  },
  {
    chapter: 'IV',
    label: 'The Shop',
    title: 'Commerce, kept discreet.',
    note: 'Sell an object, a print, a service. Payment is arranged privately between you and the buyer — the House simply holds the room.',
    kind: 'tutorial',
    visual: 'shop',
  },
  {
    chapter: 'V',
    label: 'Discretion',
    title: 'The House keeps counsel.',
    note: 'No public counts, no leaderboards, no announcements. Your presence is your own — visible to those you invite, quiet to the rest.',
    kind: 'tutorial',
    visual: 'discretion',
  },
  {
    chapter: 'VI',
    label: 'The Name',
    title: 'How shall the House address you?',
    note: 'A name set in serif. Restrained, considered, yours.',
    kind: 'name',
  },
  {
    chapter: 'VII',
    label: 'A Few Words',
    title: 'A brief, in your own hand.',
    note: 'Not a biography. Three lines, perhaps four — the kind a friend would write.',
    kind: 'bio',
  },
  {
    chapter: 'VIII',
    label: 'The Atelier',
    title: 'Choose your room.',
    note: 'You can change it later. Nothing here is permanent.',
    kind: 'atelier',
  },
  {
    chapter: 'IX',
    label: 'The Threshold',
    title: 'Welcome.',
    note: 'Your page is composed. From here, the House withdraws — you take over.',
    kind: 'threshold',
  },
];

/* ————————————————————————————————————————————
 * Little animated vignettes, all champagne + hairline.
 * No stock illustrations, no icons blaring.
 * ———————————————————————————————————————————— */

const Vignette = ({ variant }: { variant: NonNullable<Step['visual']> }) => {
  const border = 'border-[#9C7E4E]/25';
  const gold = '#9C7E4E';

  if (variant === 'ateliers') {
    return (
      <div className="grid grid-cols-3 gap-4 py-6">
        {['Obsidian', 'Ivory', 'Ecru'].map((name, i) => (
          <div
            key={name}
            className={`aspect-[3/4] border ${border} flex flex-col items-center justify-end p-4 relative overflow-hidden`}
            style={{
              background:
                i === 0
                  ? 'linear-gradient(180deg,#0e0d0c,#050505)'
                  : i === 1
                    ? 'linear-gradient(180deg,#2A2622,#c9bfa8)'
                    : 'linear-gradient(180deg,#8a7a5e,#5b4e39)',
              animation: `lux-fade 900ms ${i * 180}ms both`,
            }}
          >
            <span
              className="absolute top-3 left-3 h-px bg-current opacity-40"
              style={{ width: '32%', color: gold, animation: `lux-hairline-in 900ms ${300 + i * 180}ms both` }}
            />
            <span
              className="text-[9px] uppercase tracking-[0.4em]"
              style={{
                color: i === 1 ? '#3a3327' : gold,
                fontFamily: FONT_LABEL,
              }}
            >
              {name}
            </span>
          </div>
        ))}
        <style>{`@keyframes lux-hairline-in{from{transform:scaleX(0);transform-origin:left}to{transform:scaleX(1);transform-origin:left}}`}</style>
      </div>
    );
  }

  if (variant === 'page') {
    return (
      <div className={`border ${border} p-8 py-10 flex flex-col items-center gap-5`}>
        <div
          className="h-14 w-14 rounded-full"
          style={{
            background: 'radial-gradient(closest-side,#2A2622,#c9bfa8 70%,transparent)',
            animation: 'lux-breath 4s ease-in-out infinite',
          }}
        />
        <span className="h-2 w-32 bg-[#9C7E4E]/60" style={{ animation: 'lux-hairline-in 700ms 200ms both' }} />
        <span className="h-px w-40 bg-[#2A2622]/20" style={{ animation: 'lux-hairline-in 700ms 400ms both' }} />
        <div className="mt-3 flex flex-col gap-2 w-full max-w-[240px]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-9 border ${border} flex items-center px-4`}
              style={{ animation: `lux-fade 700ms ${500 + i * 150}ms both` }}
            >
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#2A2622]/60" style={{ fontFamily: FONT_LABEL }}>
                — link {i + 1}
              </span>
            </div>
          ))}
        </div>
        <style>{`@keyframes lux-hairline-in{from{transform:scaleX(0);opacity:0}to{transform:scaleX(1);opacity:1}}`}</style>
      </div>
    );
  }

  if (variant === 'sounds') {
    return (
      <div className={`border ${border} p-10 flex items-end justify-center gap-1.5 h-48`}>
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="w-[3px] bg-[#9C7E4E]/70 rounded-full"
            style={{
              height: `${20 + Math.sin(i * 0.7) * 30 + 30}%`,
              animation: `lux-eq 1.6s ${i * 60}ms ease-in-out infinite alternate`,
            }}
          />
        ))}
        <style>{`@keyframes lux-eq{from{transform:scaleY(.3);opacity:.4}to{transform:scaleY(1);opacity:.9}}`}</style>
      </div>
    );
  }

  if (variant === 'shop') {
    return (
      <div className="grid grid-cols-2 gap-4 py-4">
        {[0, 1].map((i) => (
          <div
            key={i}
            className={`border ${border} aspect-[4/5] flex flex-col justify-between p-5`}
            style={{ animation: `lux-fade 800ms ${i * 200}ms both` }}
          >
            <div className="h-24 border border-[#9C7E4E]/15" style={{ background: 'linear-gradient(135deg,#1a1815,#F2EDE3)' }} />
            <div className="flex items-baseline justify-between">
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#2A2622]/60" style={{ fontFamily: FONT_LABEL }}>
                Object {i + 1}
              </span>
              <span className="text-[11px] text-[#9C7E4E]" style={{ fontFamily: FONT_DISPLAY }}>
                ₹ —
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // discretion
  return (
    <div className={`border ${border} p-12 flex flex-col items-center justify-center gap-6 relative overflow-hidden`}>
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(156,126,78,0.18), transparent 60%)' }}
      />
      <div className="relative flex items-center gap-4">
        <span className="h-px w-16 bg-[#9C7E4E]/50" style={{ animation: 'lux-hairline-in 1s 200ms both' }} />
        <span className="text-[#9C7E4E] text-lg" style={{ fontFamily: FONT_DISPLAY }}>
          ✦
        </span>
        <span className="h-px w-16 bg-[#9C7E4E]/50" style={{ animation: 'lux-hairline-in 1s 200ms both' }} />
      </div>
      <span className="relative text-[10px] uppercase tracking-[0.5em] text-[#2A2622]/50" style={{ fontFamily: FONT_LABEL }}>
        Sotto voce
      </span>
      <style>{`@keyframes lux-hairline-in{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  );
};

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<LinkTheme>('obsidian' as LinkTheme);
  const [saving, setSaving] = useState(false);

  const { user } = useAuth();
  const { updateProfile } = useProfile();
  const navigate = useNavigate();

  const firstStep = STEPS[0];
  if (!firstStep) throw new Error('Onboarding must contain at least one step.');
  const current = STEPS[step] ?? firstStep;
  const isLast = step === STEPS.length - 1;

  // subtle entrance stagger reset on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const handleNext = () => {
    if (current.kind === 'name' && !displayName.trim()) {
      toast({ title: 'A name, please', description: 'Even a single word will do.', variant: 'destructive' });
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const handleBack = () => setStep((s) => Math.max(s - 1, 0));

  const handleComplete = async () => {
    setSaving(true);
    try {
      await updateProfile({
        display_name: displayName.trim() || 'New Member',
        bio: bio.trim() || '—',
        theme: selectedTheme,
        onboarding_completed: true,
      });
      toast({ title: 'Welcome to the House.' });
      navigate('/admin');
    } catch {
      toast({ title: 'A pause. Please try again.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    navigate('/auth');
    return null;
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div
      className="min-h-screen w-full bg-[#F2EDE3] text-[#2A2622] flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden"
      style={{ fontFamily: FONT_BODY }}
    >
      {/* Ambient halo */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(156,126,78,0.14) 0%, transparent 55%), radial-gradient(ellipse at 80% 100%, rgba(156,126,78,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative w-full max-w-2xl">
        {/* House mark */}
        <div className="flex flex-col items-center mb-12 lux-fade">
          <div className="relative lux-gleam mb-4">
            <div
              className="absolute inset-[-40%] rounded-full lux-breath"
              style={{ background: 'radial-gradient(closest-side, rgba(176,146,96,0.28), transparent 70%)' }}
            />
            {/* ivory backing so the black mark reads on dark */}
            <div
              className="absolute inset-[-18%] rounded-full"
              style={{
                background:
                  'radial-gradient(closest-side, hsl(38 40% 96%) 0%, hsl(38 42% 84%) 55%, hsl(38 44% 66%) 88%, transparent 100%)',
                boxShadow: 'inset 0 0 0 1px rgba(176,146,96,0.55)',
              }}
            />
            <img src={markAsset} alt="" className="relative h-10 w-10 object-contain" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.5em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_LABEL }}>
            Caelure · The Tour
          </span>
        </div>

        {/* Hairline progress */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] uppercase tracking-[0.4em] text-[#2A2622]/40" style={{ fontFamily: FONT_LABEL }}>
              Chapter {current.chapter}
            </span>
            <span className="text-[9px] uppercase tracking-[0.4em] text-[#2A2622]/40" style={{ fontFamily: FONT_LABEL }}>
              {step + 1} / {STEPS.length}
            </span>
          </div>
          <div className="relative h-px w-full bg-[#9C7E4E]/10 overflow-hidden">
            <span
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#9C7E4E]/40 via-[#9C7E4E] to-[#9C7E4E]/40 transition-all duration-[900ms] ease-[cubic-bezier(.16,.84,.24,1)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div
          key={step}
          className="border border-[#9C7E4E]/15 bg-[#EBE4D6]/60 backdrop-blur-sm p-10 lg:p-14 lux-veil"
          style={{ animation: 'lux-fade 700ms cubic-bezier(.2,.7,.2,1) both' }}
        >
          <div className="text-center mb-10">
            <span className="text-[10px] uppercase tracking-[0.45em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_LABEL }}>
              — {current.label} —
            </span>
            <h1
              className="mt-6 text-3xl lg:text-5xl font-normal text-[#2A2622] leading-[1.05] tracking-tight"
              style={{ fontFamily: FONT_DISPLAY, animation: 'lux-letter 900ms 100ms cubic-bezier(.16,.84,.24,1) both' }}
            >
              {current.title}
            </h1>
            <p
              className="mt-5 text-[#2A2622]/60 italic max-w-md mx-auto leading-relaxed"
              style={{ fontFamily: FONT_DISPLAY, animation: 'lux-fade 900ms 250ms both' }}
            >
              {current.note}
            </p>
          </div>

          {current.kind === 'prelude' && (
            <div className="flex flex-col items-center gap-8 py-6">
              <div className="flex items-center gap-4">
                <span className="h-px w-24 bg-[#9C7E4E]/40" />
                <span className="text-[#9C7E4E] text-xl lux-breath" style={{ fontFamily: FONT_DISPLAY }}>
                  ✦
                </span>
                <span className="h-px w-24 bg-[#9C7E4E]/40" />
              </div>
              <p
                className="text-[10px] uppercase tracking-[0.5em] text-[#2A2622]/40"
                style={{ fontFamily: FONT_LABEL, animation: 'lux-fade 900ms 500ms both' }}
              >
                Nine chapters. Unhurried.
              </p>
            </div>
          )}

          {current.kind === 'tutorial' && current.visual && <Vignette variant={current.visual} />}

          {current.kind === 'name' && (
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              autoFocus
              className="bg-transparent border-0 border-b border-[#9C7E4E]/25 rounded-none text-center text-2xl py-8 focus-visible:ring-0 focus-visible:border-[#9C7E4E] placeholder:text-[#2A2622]/20"
              style={{ fontFamily: FONT_DISPLAY }}
            />
          )}

          {current.kind === 'bio' && (
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="A line, a paragraph — whatever suits."
              className="bg-transparent border border-[#9C7E4E]/15 rounded-none min-h-[140px] resize-none p-6 focus-visible:ring-0 focus-visible:border-[#9C7E4E]/40 text-[#2A2622] placeholder:text-[#2A2622]/25"
            />
          )}

          {current.kind === 'atelier' && (
            <div className="max-h-[460px] overflow-y-auto pr-2">
              <ThemeSelector currentTheme={selectedTheme} onThemeChange={setSelectedTheme} />
            </div>
          )}

          {current.kind === 'threshold' && (
            <div className="flex flex-col items-center gap-6 py-6">
              <div className="lux-breath text-[#9C7E4E]">
                <Check className="h-12 w-12" strokeWidth={1} />
              </div>
              <p className="text-center text-[#2A2622]/60 max-w-md">
                Everything you've set can be reconsidered later. The House never insists.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-[#9C7E4E]/10">
            {step > 0 ? (
              <button
                onClick={handleBack}
                className="text-[11px] uppercase tracking-[0.3em] text-[#2A2622]/50 hover:text-[#9C7E4E] transition-colors inline-flex items-center gap-2 lux-engrave"
                style={{ fontFamily: FONT_LABEL }}
              >
                <ArrowLeft className="h-3 w-3" /> Back
              </button>
            ) : (
              <span />
            )}

            {!isLast ? (
              <button
                onClick={handleNext}
                className="px-8 py-3 border border-[#9C7E4E]/40 text-[#9C7E4E] rounded-full text-[11px] uppercase tracking-[0.3em] hover:bg-[#9C7E4E] hover:text-[#F2EDE3] transition-colors inline-flex items-center gap-2"
                style={{ fontFamily: FONT_LABEL }}
              >
                Continue <ArrowRight className="h-3 w-3" />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                disabled={saving}
                className="px-8 py-3 bg-[#9C7E4E] text-[#F2EDE3] rounded-full text-[11px] uppercase tracking-[0.3em] hover:bg-[#2A2622] transition-colors inline-flex items-center gap-2 disabled:opacity-50"
                style={{ fontFamily: FONT_LABEL }}
              >
                {saving ? <LuxLoader size="sm" /> : <>Enter the House <ArrowRight className="h-3 w-3" /></>}
              </button>
            )}
          </div>
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => {
              updateProfile({ onboarding_completed: true });
              navigate('/admin');
            }}
            className="text-[10px] uppercase tracking-[0.4em] text-[#2A2622]/35 hover:text-[#9C7E4E] transition-colors"
            style={{ fontFamily: FONT_LABEL }}
          >
            Skip the tour
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
