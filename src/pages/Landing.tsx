import { forwardRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Seo from '@/components/Seo';
import { useAuth } from '@/contexts/AuthContext';
import {
  ArrowRight, Sparkles, Palette, BarChart3, Music, Video, Link as LinkIcon,
  Crown, Gem, Shield, Award, Zap, Type, Lock, Eye, Swords, Check
} from 'lucide-react';

// Paper & Ink palette — Architectural editorial direction
// Tokens (kept local to this page so the rest of the app retains the dark void aesthetic):
//   paper  #f5f3ee   surface #e8e4dd   text #2d2d2d   ink #0d0d0d
const FONT_DISPLAY = "'Space Grotesk', sans-serif";
const FONT_BODY = "'DM Sans', sans-serif";

const Landing = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/home', { replace: true });
    }
  }, [user, loading, navigate]);

  return (
    <div
      className="min-h-screen w-full bg-[#f5f3ee] text-[#2d2d2d] selection:bg-[#0d0d0d] selection:text-[#f5f3ee]"
      style={{ fontFamily: FONT_BODY }}
    >
      <Seo
        title="VoidLinks — Link-in-bio Platform for Creators"
        description="Build a stunning link-in-bio page with custom themes, video backgrounds, music, premium badges, products, and analytics. Free to start."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'VoidLinks',
          url: 'https://voidlinks.netlify.app/',
        }}
      />

      {/* ===================== HERO ===================== */}
      <section className="w-full flex items-center justify-center p-4 sm:p-6 lg:p-12">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 border border-[#0d0d0d]/10 bg-white/30 backdrop-blur-sm shadow-2xl overflow-hidden rounded-sm">
          {/* Left — content */}
          <div className="lg:col-span-7 p-8 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#0d0d0d]/10">
            {/* Minimal nav */}
            <nav className="flex items-center justify-between gap-8 mb-16">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border-2 border-[#0d0d0d]" />
                <span
                  className="font-bold text-[#0d0d0d] tracking-tighter text-xl"
                  style={{ fontFamily: FONT_DISPLAY }}
                >
                  VoidLinks
                </span>
              </div>
              <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                <Link to="/battles" className="opacity-60 hover:opacity-100 transition-opacity underline-offset-4 hover:underline">
                  Battles
                </Link>
                <Link to="/upgrade" className="opacity-60 hover:opacity-100 transition-opacity underline-offset-4 hover:underline">
                  Pricing
                </Link>
                <Link to="/auth" className="opacity-60 hover:opacity-100 transition-opacity underline-offset-4 hover:underline">
                  Sign In
                </Link>
                <Link
                  to="/auth"
                  className="px-4 py-2 bg-[#0d0d0d] text-[#f5f3ee] rounded-sm font-bold text-xs tracking-widest uppercase hover:opacity-90 transition-opacity"
                >
                  Get Started
                </Link>
              </div>
              <Link
                to="/auth"
                className="md:hidden px-4 py-2 bg-[#0d0d0d] text-[#f5f3ee] rounded-sm font-bold text-xs tracking-widest uppercase"
              >
                Start
              </Link>
            </nav>

            <div className="space-y-8">
              <h1
                className="text-5xl sm:text-6xl lg:text-8xl font-bold text-[#0d0d0d] leading-[0.9] tracking-tighter"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                One Link<br />to Rule<br />Them All
              </h1>
              <p className="max-w-md text-lg lg:text-xl text-[#2d2d2d]/80 leading-relaxed">
                Create a stunning link-in-bio with custom themes, video backgrounds, music, premium badges, and powerful analytics.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/auth"
                  className="px-8 py-4 bg-[#0d0d0d] text-[#f5f3ee] font-bold rounded-sm hover:scale-[1.02] active:scale-95 transition-all shadow-lg inline-flex items-center gap-2"
                >
                  Create Your Page
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/demo"
                  className="px-8 py-4 border border-[#0d0d0d] text-[#0d0d0d] font-bold rounded-sm hover:bg-[#0d0d0d]/5 transition-colors"
                >
                  View Demo
                </Link>
              </div>
            </div>

            {/* Trust row */}
            <div className="mt-16 lg:mt-20 pt-8 border-t border-[#0d0d0d]/10 flex flex-wrap gap-x-8 gap-y-4 items-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#2d2d2d]/50">
              <span className="flex items-center gap-2"><Shield className="h-3 w-3 text-[#0d0d0d]" /> Secure & Private</span>
              <span className="flex items-center gap-2"><Zap className="h-3 w-3 text-[#0d0d0d]" /> Instant Setup</span>
              <span className="flex items-center gap-2"><Eye className="h-3 w-3 text-[#0d0d0d]" /> Real-time Analytics</span>
            </div>
          </div>

          {/* Right — mock device */}
          <div className="lg:col-span-5 bg-[#e8e4dd] p-8 lg:p-12 flex items-center justify-center relative group min-h-[480px]">
            <div className="relative w-full max-w-[320px] bg-[#f5f3ee] rounded-3xl shadow-[40px_40px_80px_-20px_rgba(0,0,0,0.15)] border border-white/50 p-6 space-y-6 transform rotate-2 group-hover:rotate-0 transition-transform duration-700">
              <div className="flex flex-col items-center space-y-4 pt-4">
                <div className="w-24 h-24 rounded-full bg-[#0d0d0d] ring-4 ring-[#e8e4dd] flex items-center justify-center text-[#f5f3ee] text-3xl font-bold shadow-inner" style={{ fontFamily: FONT_DISPLAY }}>
                  VL
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-[#0d0d0d] text-xl" style={{ fontFamily: FONT_DISPLAY }}>@void.user</h3>
                  <p className="text-xs text-[#2d2d2d]/60">Designer & Curator</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-[#e8e4dd] rounded-xl flex justify-between items-center cursor-pointer">
                  <span className="font-medium text-sm text-[#0d0d0d]">Latest Portfolio</span>
                  <ArrowRight className="w-4 h-4 text-[#0d0d0d]" />
                </div>
                <div className="p-4 bg-[#e8e4dd] rounded-xl flex justify-between items-center cursor-pointer">
                  <span className="font-medium text-sm text-[#0d0d0d]">Summer Mixtape</span>
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                </div>
                <div className="p-4 border-2 border-[#0d0d0d] rounded-xl flex justify-center items-center">
                  <span className="font-bold text-sm text-[#0d0d0d] tracking-widest uppercase">Verified Artist</span>
                </div>
              </div>

              <div className="flex justify-center gap-4 pt-2">
                <div className="w-8 h-8 rounded-full bg-[#0d0d0d]/10" />
                <div className="w-8 h-8 rounded-full bg-[#0d0d0d]/10" />
                <div className="w-8 h-8 rounded-full bg-[#0d0d0d]/10" />
              </div>
            </div>

            <div className="absolute bottom-8 right-8 bg-[#0d0d0d] text-[#f5f3ee] px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-xl">
              Premium Preview
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FEATURES ===================== */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#2d2d2d]/50">— Capabilities</span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-4xl lg:text-6xl font-bold text-[#0d0d0d] tracking-tighter leading-[1.05]" style={{ fontFamily: FONT_DISPLAY }}>
              Designed with restraint.<br />Engineered for presence.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#0d0d0d]/10">
          <FeatureCell icon={<Palette className="h-5 w-5" />} title="9+ Custom Themes" description="Void, Minimalist, Neon, Cyberpunk, Ocean, Sunset, and more." />
          <FeatureCell icon={<Video className="h-5 w-5" />} title="Video Backgrounds" description="Cinematic loops behind your identity." />
          <FeatureCell icon={<Music className="h-5 w-5" />} title="Background Music" description="An immersive sonic signature." />
          <FeatureCell icon={<Award className="h-5 w-5" />} title="Premium Badges" description="Exclusive Premium and Premium Plus marks." badge="NEW" />
          <FeatureCell icon={<Sparkles className="h-5 w-5" />} title="20+ Decorations" description="Glitch, sparkle, fire, rainbow effects." badge="NEW" />
          <FeatureCell icon={<Swords className="h-5 w-5" />} title="Profile Battles" description="24-hour PvP voting. Climb the leaderboard." badge="HOT" />
          <FeatureCell icon={<Type className="h-5 w-5" />} title="Custom Fonts" description="Upload your own or browse Google Fonts." />
          <FeatureCell icon={<BarChart3 className="h-5 w-5" />} title="Advanced Analytics" description="Views, clicks, top links, daily engagement." />
          <FeatureCell icon={<LinkIcon className="h-5 w-5" />} title="Unlimited Links" description="Free 5 · Premium 20 · Plus Unlimited." />
          <FeatureCell icon={<Lock className="h-5 w-5" />} title="Hide Branding" description="A cleaner canvas for Premium members." />
        </div>
      </section>

      {/* ===================== PRICING ===================== */}
      <section className="w-full bg-[#e8e4dd] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#2d2d2d]/60">— Pricing</span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl lg:text-6xl font-bold text-[#0d0d0d] tracking-tighter leading-[1.05]" style={{ fontFamily: FONT_DISPLAY }}>
                Start free.<br />Upgrade when you're ready.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#0d0d0d]/10 border border-[#0d0d0d]/10">
            <PricingCell
              name="Free"
              price="₹0"
              period="forever"
              features={['5 links', 'Basic themes', 'Basic analytics', 'Music & video background']}
              icon={<Sparkles className="h-5 w-5" />}
            />
            <PricingCell
              name="Premium"
              price="₹1,000"
              period="/month"
              features={['20 links', 'All themes', 'Premium badge', 'Hide branding', 'Advanced analytics']}
              icon={<Gem className="h-5 w-5" />}
              popular
            />
            <PricingCell
              name="Premium Plus"
              price="₹1,800"
              period="/month"
              features={['Unlimited links', 'Exclusive decorations', 'Premium Plus badge', 'Custom layout', 'Priority support']}
              icon={<Crown className="h-5 w-5" />}
              comingSoon
            />
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/upgrade"
              className="px-8 py-4 border border-[#0d0d0d] text-[#0d0d0d] font-bold rounded-sm hover:bg-[#0d0d0d] hover:text-[#f5f3ee] transition-colors inline-flex items-center gap-2"
            >
              View Full Pricing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="border border-[#0d0d0d]/10 bg-[#0d0d0d] text-[#f5f3ee] p-12 lg:p-20 rounded-sm grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5f3ee]/50">— Begin</span>
            <h2 className="mt-6 text-4xl lg:text-6xl font-bold tracking-tighter leading-[1.05]" style={{ fontFamily: FONT_DISPLAY }}>
              Your link.<br />Your identity. Perfected.
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/auth"
              className="px-8 py-4 bg-[#f5f3ee] text-[#0d0d0d] font-bold rounded-sm hover:scale-[1.02] active:scale-95 transition-all inline-flex items-center gap-2"
            >
              Create Your Page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="w-full border-t border-[#0d0d0d]/10 px-6 lg:px-12 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full border-2 border-[#0d0d0d]" />
            <span className="font-bold text-[#0d0d0d] tracking-tighter" style={{ fontFamily: FONT_DISPLAY }}>VoidLinks</span>
            <span className="text-xs text-[#2d2d2d]/50 ml-3">© 2026</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#2d2d2d]/70">
            <a href="https://discord.gg/xqvJ7ZhSDz" target="_blank" rel="noopener noreferrer" className="hover:text-[#0d0d0d] transition-colors">Discord</a>
            <Link to="/artists" className="hover:text-[#0d0d0d] transition-colors">Artists</Link>
            <Link to="/voidsounds?apply=true" className="hover:text-[#0d0d0d] transition-colors">Apply as Artist</Link>
            <Link to="/privacy-policy" className="hover:text-[#0d0d0d] transition-colors">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-[#0d0d0d] transition-colors">Terms</Link>
            <Link to="/refund-policy" className="hover:text-[#0d0d0d] transition-colors">Refund</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCellProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

const FeatureCell = forwardRef<HTMLDivElement, FeatureCellProps>(
  ({ icon, title, description, badge }, ref) => (
    <div
      ref={ref}
      className="relative p-8 border-r border-b border-[#0d0d0d]/10 bg-[#f5f3ee] hover:bg-[#e8e4dd]/40 transition-colors group"
    >
      {badge && (
        <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#0d0d0d] text-[#f5f3ee] tracking-widest">
          {badge}
        </span>
      )}
      <div className="w-10 h-10 rounded-sm bg-[#0d0d0d] text-[#f5f3ee] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-[#0d0d0d] mb-2 tracking-tight" style={{ fontFamily: FONT_DISPLAY }}>{title}</h3>
      <p className="text-sm text-[#2d2d2d]/70 leading-relaxed">{description}</p>
    </div>
  )
);
FeatureCell.displayName = 'FeatureCell';

interface PricingCellProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  icon: React.ReactNode;
  popular?: boolean;
  comingSoon?: boolean;
}

const PricingCell = forwardRef<HTMLDivElement, PricingCellProps>(
  ({ name, price, period, features, icon, popular, comingSoon }, ref) => (
    <div
      ref={ref}
      className={`relative p-10 bg-[#f5f3ee] ${popular ? 'bg-[#0d0d0d] text-[#f5f3ee]' : ''}`}
    >
      {popular && (
        <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#f5f3ee] text-[#0d0d0d] tracking-widest">
          POPULAR
        </span>
      )}
      {comingSoon && (
        <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#0d0d0d] text-[#f5f3ee] tracking-widest">
          SOON
        </span>
      )}
      <div className={`w-10 h-10 rounded-sm flex items-center justify-center mb-6 ${popular ? 'bg-[#f5f3ee] text-[#0d0d0d]' : 'bg-[#0d0d0d] text-[#f5f3ee]'}`}>
        {icon}
      </div>
      <h3 className={`text-sm font-bold uppercase tracking-[0.2em] mb-4 ${popular ? 'text-[#f5f3ee]/70' : 'text-[#2d2d2d]/60'}`}>{name}</h3>
      <div className="mb-8 flex items-baseline gap-1">
        <span className="text-5xl font-bold tracking-tighter" style={{ fontFamily: FONT_DISPLAY }}>{price}</span>
        <span className={`text-sm ${popular ? 'text-[#f5f3ee]/60' : 'text-[#2d2d2d]/60'}`}>{period}</span>
      </div>
      <ul className="space-y-3">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm">
            <Check className={`h-4 w-4 mt-0.5 shrink-0 ${popular ? 'text-[#f5f3ee]' : 'text-[#0d0d0d]'}`} />
            <span className={popular ? 'text-[#f5f3ee]/90' : 'text-[#2d2d2d]/80'}>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  )
);
PricingCell.displayName = 'PricingCell';

export default Landing;
