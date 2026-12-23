import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@/lib/router-compat';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Loader2, ArrowLeft, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Seo from '@/components/Seo';
import VoidLogo from '@/components/VoidLogo';
import MembershipBenefits from '@/components/MembershipBenefits';

const applicationSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email').max(255),
  occupation: z.string().trim().max(160).optional().or(z.literal('')),
  location: z.string().trim().max(160).optional().or(z.literal('')),
  why_join: z.string().trim().min(40, 'Please share at least a short paragraph (40+ characters)').max(2000),
  instagram_handle: z.string().trim().max(80).optional().or(z.literal('')),
  portfolio_url: z.string().trim().max(300).url('Please enter a valid URL').optional().or(z.literal('')),
  founding_interest: z.boolean(),
});

type FormState = z.infer<typeof applicationSchema>;

const initialState: FormState = {
  full_name: '',
  email: '',
  occupation: '',
  location: '',
  why_join: '',
  instagram_handle: '',
  portfolio_url: '',
  founding_interest: true,
};

const Apply = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [seatsLeft, setSeatsLeft] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.rpc('founding_seats_remaining');
      if (typeof data === 'number') setSeatsLeft(data);
    })();
  }, []);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = applicationSchema.safeParse(form);
    if (!result.success) {
      const next: Partial<Record<keyof FormState, string>> = {};
      result.error.errors.forEach((err) => {
        const key = err.path[0] as keyof FormState;
        if (!next[key]) next[key] = err.message;
      });
      setErrors(next);
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from('membership_applications').insert({
        full_name: result.data.full_name,
        email: result.data.email,
        occupation: result.data.occupation || null,
        location: result.data.location || null,
        why_join: result.data.why_join,
        instagram_handle: result.data.instagram_handle || null,
        portfolio_url: result.data.portfolio_url || null,
        founding_interest: result.data.founding_interest,
      });
      if (error) throw error;
      setSubmitted(true);
    } catch (err: any) {
      toast({
        title: 'Application could not be submitted',
        description: err.message || 'Please try again in a moment.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <>
        <Seo
          title="Application received | Élanor Caelure"
          description="Your application to the House of Élanor has been received and is now under review."
          path="/apply"
        />
        <div className="min-h-screen flex items-center justify-center p-6 bg-background">
          <article className="relative max-w-xl w-full rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-10 md:p-14 text-center space-y-6 overflow-hidden">
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, #9C7E4Eaa, transparent)' }}
            />
            <div className="h-14 w-14 mx-auto rounded-full border border-[#9C7E4E]/50 flex items-center justify-center">
              <Check className="h-6 w-6" style={{ color: '#9C7E4E' }} />
            </div>
            <p className="text-[10px] tracking-[0.45em] uppercase text-muted-foreground">Application Received</p>
            <h1 className="font-display text-3xl tracking-tight text-foreground">
              Thank you for applying.
            </h1>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Your application is now under quiet review by the House.
              We respond to every applicant by email, typically within seven days.
              Until then, please consider our correspondence forthcoming.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline" onClick={() => navigate('/')}>
                Return to the Foyer
              </Button>
              <Button variant="ghost" onClick={() => { setSubmitted(false); setForm(initialState); }}>
                Submit another application
              </Button>
            </div>
          </article>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo
        title="Apply for Membership | Élanor Caelure"
        description="Apply to join the House of Élanor — a curated membership for those who value excellence, creativity, and intentional living."
        path="/apply"
      />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/40">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link to="/">
              <VoidLogo size="sm" />
            </Link>
            <Link
              to="/auth"
              className="text-xs tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Member Sign-in
            </Link>
          </div>
        </header>

        {/* Hero */}
        <section className="max-w-3xl mx-auto px-6 pt-20 pb-12 text-center space-y-5">
          <p className="text-[10px] tracking-[0.5em] uppercase text-muted-foreground">By Application Only</p>
          <h1
            className="font-display text-4xl md:text-6xl tracking-tight leading-[1.05]"
            style={{
              backgroundImage: 'linear-gradient(110deg, #f5f0e6 0%, #9C7E4E 55%, #f5f0e6 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Apply for Membership
          </h1>
          <p className="text-base md:text-lg text-muted-foreground italic max-w-xl mx-auto leading-relaxed">
            Élanor is a private house. Each application is read carefully; the door
            opens only for those whose presence enriches it.
          </p>
        </section>

        {/* Benefits Card */}
        <section className="max-w-5xl mx-auto px-6 pb-16">
          <MembershipBenefits />
        </section>

        {/* Application Form */}
        <section className="max-w-3xl mx-auto px-6 pb-24">
          <form
            onSubmit={handleSubmit}
            className="relative rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-8 md:p-12 space-y-8 overflow-hidden"
          >
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, #9C7E4Eaa, transparent)' }}
            />

            <div className="text-center space-y-2">
              <p className="text-[10px] tracking-[0.45em] uppercase text-muted-foreground">The Form</p>
              <h2 className="font-display text-2xl md:text-3xl tracking-tight text-foreground">
                A Letter of Introduction
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="full_name" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Full Name</Label>
                <Input
                  id="full_name"
                  value={form.full_name}
                  onChange={(e) => update('full_name', e.target.value)}
                  placeholder="As you would wish to be addressed"
                  maxLength={120}
                />
                {errors.full_name && <p className="text-xs text-destructive">{errors.full_name}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="email" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="you@domain.com"
                  maxLength={255}
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="occupation" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Occupation</Label>
                <Input
                  id="occupation"
                  value={form.occupation}
                  onChange={(e) => update('occupation', e.target.value)}
                  placeholder="Artist, founder, writer…"
                  maxLength={160}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Location</Label>
                <Input
                  id="location"
                  value={form.location}
                  onChange={(e) => update('location', e.target.value)}
                  placeholder="City, Country"
                  maxLength={160}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instagram_handle" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Instagram (optional)</Label>
                <Input
                  id="instagram_handle"
                  value={form.instagram_handle}
                  onChange={(e) => update('instagram_handle', e.target.value)}
                  placeholder="@yourhandle"
                  maxLength={80}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="portfolio_url" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Portfolio / Site (optional)</Label>
                <Input
                  id="portfolio_url"
                  type="url"
                  value={form.portfolio_url}
                  onChange={(e) => update('portfolio_url', e.target.value)}
                  placeholder="https://"
                  maxLength={300}
                />
                {errors.portfolio_url && <p className="text-xs text-destructive">{errors.portfolio_url}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="why_join" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Why Élanor
                </Label>
                <Textarea
                  id="why_join"
                  value={form.why_join}
                  onChange={(e) => update('why_join', e.target.value)}
                  placeholder="Tell us, in a few sentences, what draws you to the House — and what you might bring to it."
                  rows={6}
                  maxLength={2000}
                />
                <div className="flex justify-between text-xs">
                  {errors.why_join ? (
                    <p className="text-destructive">{errors.why_join}</p>
                  ) : (
                    <span className="text-muted-foreground italic">A short paragraph is sufficient.</span>
                  )}
                  <span className="text-muted-foreground">{form.why_join.length}/2000</span>
                </div>
              </div>

              <div className="md:col-span-2 flex items-start justify-between gap-4 rounded-lg border border-[#9C7E4E]/30 bg-[#9C7E4E]/5 p-4">
                <div className="space-y-1">
                  <Label htmlFor="founding_interest" className="text-sm text-foreground">
                    I wish to be considered for Founding Membership
                  </Label>
                  <p className="text-xs text-muted-foreground italic">
                    Reserved for the first 100 accepted applications.
                    {seatsLeft !== null && (
                      <span className="ml-1 text-[#9C7E4E] not-italic tracking-[0.1em]">
                        {seatsLeft} {seatsLeft === 1 ? 'seat' : 'seats'} remaining
                      </span>
                    )}
                  </p>
                </div>
                <Switch
                  id="founding_interest"
                  checked={form.founding_interest}
                  onCheckedChange={(v) => update('founding_interest', v)}
                />
              </div>
            </div>

            <div className="pt-2 space-y-4">
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 text-xs tracking-[0.3em] uppercase"
                style={{
                  background: 'linear-gradient(110deg, #9C7E4E, #b89668)',
                  color: '#0b0b0c',
                }}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Submit Application'}
              </Button>
              <p className="text-[11px] text-muted-foreground italic text-center leading-relaxed">
                By submitting, you acknowledge that membership is granted at the
                sole discretion of the House. Applications are reviewed to preserve
                the quality and character of Élanor.
              </p>
            </div>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              Return to the Foyer
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Apply;
