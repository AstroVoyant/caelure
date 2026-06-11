import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import ThemeSelector from '@/components/admin/ThemeSelector';
import type { LinkTheme } from '@/types/database';
import markAsset from '@/assets/caelure-mark.png.asset.json';
import { ArrowRight, ArrowLeft, Loader2, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const FONT_DISPLAY = "'Instrument Serif', Georgia, serif";
const FONT_BODY = "'DM Sans', sans-serif";
const FONT_LABEL = "'Space Grotesk', sans-serif";

const STEPS = [
  {
    chapter: 'I',
    label: 'The Name',
    title: 'How shall the House address you?',
    note: 'A name set in serif. Restrained, considered, yours.',
  },
  {
    chapter: 'II',
    label: 'A Few Words',
    title: 'A brief, in your own hand.',
    note: 'Not a biography. Three lines, perhaps four — the kind a friend would write.',
  },
  {
    chapter: 'III',
    label: 'The Atelier',
    title: 'Choose your room.',
    note: 'Each atelier is a complete environment — palette, paper, and light. You can change it later.',
  },
  {
    chapter: 'IV',
    label: 'The Threshold',
    title: 'Welcome.',
    note: 'Your page is composed. From here, the House withdraws — you take over.',
  },
];

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<LinkTheme>('obsidian' as LinkTheme);
  const [saving, setSaving] = useState(false);

  const { user } = useAuth();
  const { updateProfile } = useProfile();
  const navigate = useNavigate();

  const current = STEPS[step];

  const handleNext = () => {
    if (step === 0 && !displayName.trim()) {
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

  return (
    <div
      className="min-h-screen w-full bg-[#0a0a0a] text-[#efe8d8] flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden"
      style={{ fontFamily: FONT_BODY }}
    >
      {/* Ambient halo */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(212,183,135,0.14) 0%, transparent 55%), radial-gradient(ellipse at 80% 100%, rgba(212,183,135,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative w-full max-w-2xl">
        {/* House mark */}
        <div className="flex flex-col items-center mb-14 lux-fade">
          <div className="relative lux-gleam mb-4">
            <div
              className="absolute inset-[-40%] rounded-full lux-breath"
              style={{ background: 'radial-gradient(closest-side, rgba(220,196,140,0.22), transparent 70%)' }}
            />
            <img src={markAsset.url} alt="" className="relative h-10 w-10 object-contain invert" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.5em] text-[#d4b787]/70" style={{ fontFamily: FONT_LABEL }}>
            Élanor Caelure · Onboarding
          </span>
        </div>

        {/* Chapter rail */}
        <div className="flex items-center justify-center gap-6 mb-14">
          {STEPS.map((s, i) => (
            <div key={s.chapter} className="flex items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={`text-[10px] uppercase tracking-[0.3em] transition-colors duration-700 ${
                    i <= step ? 'text-[#d4b787]' : 'text-[#efe8d8]/25'
                  }`}
                  style={{ fontFamily: FONT_LABEL }}
                >
                  {s.chapter}
                </span>
                <span
                  className={`h-px transition-all duration-700 ${
                    i === step ? 'w-10 bg-[#d4b787]' : i < step ? 'w-10 bg-[#d4b787]/60' : 'w-6 bg-[#efe8d8]/10'
                  }`}
                />
              </div>
              {i < STEPS.length - 1 && <span className="text-[#d4b787]/15">·</span>}
            </div>
          ))}
        </div>

        {/* Card */}
        <div
          key={step}
          className="border border-[#d4b787]/15 bg-[#0d0c0b]/60 backdrop-blur-sm p-10 lg:p-14 lux-veil"
        >
          <div className="text-center mb-10">
            <span className="text-[10px] uppercase tracking-[0.45em] text-[#d4b787]/70" style={{ fontFamily: FONT_LABEL }}>
              — {current.label} —
            </span>
            <h1
              className="mt-6 text-3xl lg:text-5xl font-normal text-[#efe8d8] leading-[1.05] tracking-tight"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              {current.title}
            </h1>
            <p className="mt-5 text-[#efe8d8]/55 italic max-w-md mx-auto" style={{ fontFamily: FONT_DISPLAY }}>
              {current.note}
            </p>
          </div>

          {step === 0 && (
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              autoFocus
              className="bg-transparent border-0 border-b border-[#d4b787]/25 rounded-none text-center text-2xl py-8 focus-visible:ring-0 focus-visible:border-[#d4b787] placeholder:text-[#efe8d8]/20"
              style={{ fontFamily: FONT_DISPLAY }}
            />
          )}

          {step === 1 && (
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="A line, a paragraph — whatever suits."
              className="bg-transparent border border-[#d4b787]/15 rounded-none min-h-[140px] resize-none p-6 focus-visible:ring-0 focus-visible:border-[#d4b787]/40 text-[#efe8d8] placeholder:text-[#efe8d8]/25"
            />
          )}

          {step === 2 && (
            <div className="max-h-[460px] overflow-y-auto pr-2">
              <ThemeSelector currentTheme={selectedTheme} onThemeChange={setSelectedTheme} />
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center gap-6 py-6">
              <div className="lux-breath text-[#d4b787]">
                <Check className="h-12 w-12" strokeWidth={1} />
              </div>
              <p className="text-center text-[#efe8d8]/60 max-w-md">
                Everything you've set can be reconsidered later. The House never insists.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-[#d4b787]/10">
            {step > 0 ? (
              <button
                onClick={handleBack}
                className="text-[11px] uppercase tracking-[0.3em] text-[#efe8d8]/50 hover:text-[#d4b787] transition-colors inline-flex items-center gap-2 lux-engrave"
                style={{ fontFamily: FONT_LABEL }}
              >
                <ArrowLeft className="h-3 w-3" /> Back
              </button>
            ) : (
              <span />
            )}

            {step < STEPS.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-8 py-3 border border-[#d4b787]/40 text-[#d4b787] rounded-full text-[11px] uppercase tracking-[0.3em] hover:bg-[#d4b787] hover:text-[#0a0a0a] transition-colors inline-flex items-center gap-2"
                style={{ fontFamily: FONT_LABEL }}
              >
                Continue <ArrowRight className="h-3 w-3" />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                disabled={saving}
                className="px-8 py-3 bg-[#d4b787] text-[#0a0a0a] rounded-full text-[11px] uppercase tracking-[0.3em] hover:bg-[#efe8d8] transition-colors inline-flex items-center gap-2 disabled:opacity-50"
                style={{ fontFamily: FONT_LABEL }}
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Enter the House <ArrowRight className="h-3 w-3" /></>}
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
            className="text-[10px] uppercase tracking-[0.4em] text-[#efe8d8]/35 hover:text-[#d4b787] transition-colors"
            style={{ fontFamily: FONT_LABEL }}
          >
            Defer for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
