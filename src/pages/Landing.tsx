import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@/lib/router-compat';
import Seo from '@/components/Seo';
import { useAuth } from '@/contexts/AuthContext';
import { useAteliers } from '@/hooks/useAteliers';
import logoImg from '@/assets/caelure-mark.png';
import { GoldDust, Magnetic, MaisonIntro } from '@/components/maison/MaisonMotion';
import CardStackStory from '@/components/maison/CardStackStory';
import { useScrollScrub } from '@/components/maison/scroll-scrub';
import {
  ArrowRight, Sparkles, Palette, BarChart3, Music, Video, Link as LinkIcon,
  Crown, Gem, Shield, Award, Type, Lock, Eye, Check, GalleryHorizontal, ChevronDown, Mail
} from 'lucide-react';

// Dark Luxury — Obsidian + Champagne
// Local tokens (kept on this page so design feels deliberate per-section):
//   ink #F2EDE3  surface #EFEAE0  line rgba(156,126,78,.12)  gold #9C7E4E  cream #2A2622
const FONT_DISPLAY = "'Instrument Serif', Georgia, serif";
const FONT_BODY = "'Work Sans', sans-serif";
const FONT_MONO_LABEL = "'Space Grotesk', sans-serif";

const Landing = () => {
  const { user, loading } = useAuth();
  const { ateliers } = useAteliers();
  const featuredAteliers = ateliers.slice(0, 4);
  const navigate = useNavigate();
  const [activeAtelier, setActiveAtelier] = useState<string | null>(null);
  useScrollScrub();

  useEffect(() => {
    if (!loading && user) navigate('/home', { replace: true });
  }, [user, loading, navigate]);

  // Quiet scroll reveal — sections settle in as you read down the page.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.lux-reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [featuredAteliers.length]);

  return (
    <div
      className="min-h-screen w-full bg-[#F2EDE3] text-[#2A2622] selection:bg-[#9C7E4E] selection:text-[#F2EDE3]"
      style={{ fontFamily: FONT_BODY }}
    >
      <MaisonIntro logoSrc={logoImg} holdMs={1500} />
      <Seo
        title="Élanor Caelure — A Curated Link-in-Bio for Discerning Creators"
        description="Your entire digital footprint, curated with restraint. Premium themes, video & music backgrounds, refined analytics, and a luxury creator marketplace."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org', '@type': 'WebSite',
          name: 'Élanor Caelure', url: 'https://voidlinks.netlify.app/',
        }}
      />

      {/* ============== NAV ============== */}
      <nav className="w-full border-b border-[#9C7E4E]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="" className="h-7 w-7 object-contain" />
            <div className="flex flex-col leading-none">
              <span className="font-medium tracking-tight text-[#2A2622] text-lg" style={{ fontFamily: FONT_MONO_LABEL }}>
                Élanor Caelure
              </span>
              <span className="text-[9px] tracking-[0.4em] uppercase text-[#9C7E4E]/70 mt-0.5" style={{ fontFamily: FONT_MONO_LABEL }}>
                A House by Élanor
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[13px] tracking-wide text-[#2A2622]/70">
            <Link to="/showcase" className="hover:text-[#9C7E4E] transition-colors">Atelier</Link>
            <Link to="/apply" className="hover:text-[#9C7E4E] transition-colors">Membership</Link>
            <Link to="/artists" className="hover:text-[#9C7E4E] transition-colors">Artists</Link>
            <a href="#faq" className="hover:text-[#9C7E4E] transition-colors">Questions</a>
            <Link to="/auth" className="hover:text-[#9C7E4E] transition-colors">Sign In</Link>
            <Link
              to="/apply"
              className="px-5 py-2 border border-[#9C7E4E]/40 text-[#9C7E4E] rounded-full text-xs uppercase tracking-[0.2em] hover:bg-[#9C7E4E] hover:text-[#F2EDE3] transition-colors"
            >
              Begin
            </Link>
          </div>
          <Link
            to="/apply"
            className="md:hidden px-4 py-1.5 border border-[#9C7E4E]/40 text-[#9C7E4E] rounded-full text-[10px] uppercase tracking-[0.2em]"
          >
            Begin
          </Link>
        </div>
      </nav>

      {/* ============== HERO ============== */}
      <section data-scrub className="sx-rise relative w-full overflow-hidden">
        <GoldDust density={0.65} />
        {/* atmospheric glow */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(156,126,78,0.18) 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(156,126,78,0.07) 0%, transparent 60%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-32 lg:pt-36 lg:pb-44 text-center">
          <div className="flex justify-center mb-10">
            <img src={logoImg} alt="Élanor Caelure" className="h-20 w-20 opacity-95" />
          </div>
          <span
            className="text-[10px] font-medium uppercase tracking-[0.45em] text-[#9C7E4E]/70 mb-6 inline-block"
            style={{ fontFamily: FONT_MONO_LABEL }}
          >
            — Est. MMXXVI · A Quiet Luxury Maison —
          </span>
          <h1
            className="text-5xl sm:text-6xl lg:text-8xl font-normal text-[#2A2622] leading-[0.95] tracking-tight max-w-5xl mx-auto"
            style={{ fontFamily: FONT_DISPLAY }}
          >
            Your Entire Digital Footprint,<br />
            <em className="text-[#9C7E4E] not-italic" style={{ fontStyle: 'italic' }}>Curated with Restraint.</em>
          </h1>
          <p className="mt-10 max-w-xl mx-auto text-lg text-[#2A2622]/65 leading-relaxed">
            A discreet atelier for the modern creator — every link, every product, every story,
            composed with the care of a private commission.
          </p>
          <div className="mt-14 flex flex-wrap gap-4 justify-center">
            <Magnetic strength={0.18} reach={64}>
              <Link
                to="/apply"
                className="px-9 py-4 bg-[#9C7E4E] text-[#F2EDE3] font-medium rounded-full hover:bg-[#2A2622] transition-colors inline-flex items-center gap-2 tracking-wide"
              >
                Request Membership <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.16} reach={64}>
              <Link
                to="/demo"
                className="px-9 py-4 border border-[#9C7E4E]/30 text-[#2A2622] rounded-full hover:border-[#9C7E4E]/70 transition-colors tracking-wide"
              >
                View the Atelier
              </Link>
            </Magnetic>
          </div>

          {/* Hairline trust row */}
          <div className="mt-24 pt-10 border-t border-[#9C7E4E]/10 flex flex-wrap gap-x-12 gap-y-4 items-center justify-center text-[10px] uppercase tracking-[0.3em] text-[#2A2622]/40" style={{ fontFamily: FONT_MONO_LABEL }}>
            <span className="flex items-center gap-2"><Shield className="h-3 w-3 text-[#9C7E4E]" /> Discreet & Secure</span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-2"><Eye className="h-3 w-3 text-[#9C7E4E]" /> Refined Analytics</span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-2"><Award className="h-3 w-3 text-[#9C7E4E]" /> Hand-Curated Atelier</span>
          </div>
        </div>
      </section>

      <CardStackStory logoSrc={logoImg} cta={<Link to="/apply" className="inline-flex h-12 items-center rounded-md bg-primary px-7 font-medium text-primary-foreground">Request Membership</Link>} />

      {/* ============== CAPABILITIES ============== */}
      <section data-scrub className="sx-rise w-full border-t border-[#9C7E4E]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-28 lg:py-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_MONO_LABEL }}>
                — The House
              </span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl lg:text-6xl font-normal text-[#2A2622] tracking-tight leading-[1.05]" style={{ fontFamily: FONT_DISPLAY }}>
                A workshop of <em className="italic text-[#9C7E4E]">considered</em> details.
              </h2>
            </div>
          </div>

          <div data-scrub className="sx-stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#9C7E4E]/10 border border-[#9C7E4E]/10">
            <Cell icon={<Palette />} title="Atelier Themes" description="A curated wardrobe of dark, light, and bespoke palettes — Obsidian, Ivory, Champagne." />
            <Cell icon={<Video />} title="Cinematic Backgrounds" description="Looped video signatures, soft and unhurried — set the room before a word is read." />
            <Cell icon={<Music />} title="Sonic Identity" description="A discreet score behind your page. On by default, never overbearing." />
            <Cell icon={<Award />} title="House Marks" description="Hand-awarded badges for verified artists, premium members, and platform stewards." />
            <Cell icon={<GalleryHorizontal />} title="The Atelier Gallery" description="A rotating salon of the finest creator pages, hand-picked by the house." />
            <Cell icon={<Type />} title="Bespoke Typography" description="Upload a private wordmark or choose from a tightly edited library of typefaces." />
            <Cell icon={<BarChart3 />} title="Quiet Analytics" description="Views, clicks, top links — presented with the same restraint as the rest of the page." />
            <Cell icon={<LinkIcon />} title="Considered Links" description="Five for the curious, twenty for the committed, unlimited for the connoisseur." />
            <Cell icon={<Lock />} title="Anonymity by Default" description="Hide platform branding entirely — your identity, undiluted." />
            <Cell icon={<Mail />} title="Private Correspondence" description="A guestbook visible only to you and its author — intimacy, not spectacle." />
            <Cell icon={<Crown />} title="Concierge Access" description="Summon every corner of your page with a single keyboard gesture." />
            <Cell icon={<Sparkles />} title="Quiet Effects" description="Subtle motion and ambient presence that never competes with your work." />
          </div>
        </div>
      </section>

      {/* ============== ATELIER (replaces Battles) ============== */}
      <section data-scrub className="sx-rise w-full border-t border-[#9C7E4E]/10 bg-[#EBE4D6]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-28 lg:py-36 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_MONO_LABEL }}>
              — The Atelier
            </span>
            <h2 className="mt-6 text-4xl lg:text-6xl font-normal text-[#2A2622] tracking-tight leading-[1.05]" style={{ fontFamily: FONT_DISPLAY }}>
              An <em className="italic text-[#9C7E4E]">invited</em> salon, not a leaderboard.
            </h2>
            <p className="mt-8 text-[#2A2622]/65 leading-relaxed max-w-md">
              We retired our public battles. In their place, the Atelier — a quietly maintained gallery
              of creator pages selected by the house. No counters, no contests; just considered work,
              presented well.
            </p>
            <Link
              to="/showcase"
              className="mt-10 inline-flex items-center gap-2 text-[#9C7E4E] hover:text-[#2A2622] transition-colors text-sm uppercase tracking-[0.2em]"
              style={{ fontFamily: FONT_MONO_LABEL }}
            >
              Visit the Atelier <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-px bg-[#9C7E4E]/10 border border-[#9C7E4E]/10">
            {featuredAteliers.map((a, i) => {
              const isLight = a.mood === 'ivory';
              const isActive = activeAtelier === a.id;
              const palette = isLight
                ? ['#26221E', '#9C7E4E', '#E4DCCB']
                : ['#EFE7D8', a.accent, '#29241F'];
              return (
              <Link
                key={a.id}
                to="/showcase"
                aria-label={`Preview ${a.name}; open the Atelier gallery`}
                onFocus={() => setActiveAtelier(a.id)}
                onBlur={() => setActiveAtelier(null)}
                onMouseEnter={() => setActiveAtelier(a.id)}
                onMouseLeave={() => setActiveAtelier(null)}
                onClick={(event) => {
                  if (window.matchMedia('(hover: none)').matches && !isActive) {
                    event.preventDefault();
                    setActiveAtelier(a.id);
                  }
                }}
                className={`atelier-preview relative aspect-[4/5] p-5 sm:p-8 flex flex-col justify-between group overflow-hidden focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#9C7E4E] focus-visible:ring-inset ${isActive ? 'is-active' : ''}`}
                style={{
                  backgroundColor: isLight ? '#f5f3ee' : a.mood === 'champagne' ? '#161310' : '#0b0b0c',
                  animation: `lux-veil 1.2s ${0.1 * i}s cubic-bezier(0.22,1,0.36,1) both`,
                }}
              >
                <div aria-hidden className="atelier-preview__wash absolute inset-0 pointer-events-none" style={{ backgroundColor: a.accent }} />
                <span className="relative text-[10px] uppercase tracking-[0.3em]" style={{ fontFamily: FONT_MONO_LABEL, color: a.accent, opacity: 0.75 }}>
                  Atelier № {String(i + 1).padStart(2, '0')}
                </span>
                <div className="atelier-preview__pane relative border p-4 sm:p-5" style={{ borderColor: `${a.accent}55` }}>
                  <div className="atelier-preview__rule h-px w-12 mb-4" style={{ backgroundColor: a.accent, opacity: 0.6 }} />
                  <h3 className="text-2xl sm:text-3xl mb-1.5" style={{ fontFamily: FONT_DISPLAY, color: isLight ? '#26221E' : '#EFE7D8' }}>{a.name}</h3>
                  <p className="text-[11px] italic" style={{ fontFamily: FONT_DISPLAY, color: isLight ? '#26221E99' : '#EFE7D899' }}>{a.tagline}</p>
                  <div className="atelier-preview__details mt-5 flex items-end justify-between gap-3">
                    <span className="text-[9px] uppercase tracking-[0.2em]" style={{ fontFamily: FONT_MONO_LABEL, color: isLight ? '#26221E99' : '#EFE7D899' }}>Touch · Tone · Type</span>
                    <span className="flex gap-1.5" aria-label="Atelier color palette">
                      {palette.map((color, swatchIndex) => (
                        <span key={color} className="atelier-preview__swatch h-3 w-3 rounded-full border border-white/20" style={{ backgroundColor: color, transitionDelay: `${swatchIndex * 70}ms` }} />
                      ))}
                    </span>
                  </div>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== MEMBERSHIP ============== */}
      <section data-scrub className="sx-rise w-full border-t border-[#9C7E4E]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-28 lg:py-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_MONO_LABEL }}>
                — Membership
              </span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-4xl lg:text-6xl font-normal text-[#2A2622] tracking-tight leading-[1.05]" style={{ fontFamily: FONT_DISPLAY }}>
                By <em className="italic text-[#9C7E4E]">letter</em>,<br />not by checkout.
              </h2>
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center py-12">
            <p className="text-sm tracking-[0.2em] uppercase text-[#9C7E4E]/70 mb-6" style={{ fontFamily: FONT_MONO_LABEL }}>
              Membership is by application only
            </p>
            <p className="text-lg text-[#2A2622]/80 leading-relaxed italic" style={{ fontFamily: FONT_DISPLAY }}>
              The House does not sell tiers. Each member is invited after a quiet review — a single, considered standard of access.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/apply"
              className="px-8 py-4 border border-[#9C7E4E]/40 text-[#9C7E4E] rounded-full hover:bg-[#9C7E4E] hover:text-[#F2EDE3] transition-colors inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase"
              style={{ fontFamily: FONT_MONO_LABEL }}
            >
              Submit a Letter <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============== FAQ ============== */}
      <section id="faq" data-scrub className="sx-rise w-full border-t border-[#9C7E4E]/10 bg-[#EBE4D6]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 py-28 lg:py-36">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_MONO_LABEL }}>
              — Questions of Substance
            </span>
            <h2 className="mt-6 text-4xl lg:text-6xl font-normal text-[#2A2622] tracking-tight leading-[1.05]" style={{ fontFamily: FONT_DISPLAY }}>
              Matters of <em className="italic text-[#9C7E4E]">protocol.</em>
            </h2>
          </div>

          <div className="space-y-0 border-t border-[#9C7E4E]/10">
            <FaqItem
              question="How does membership pricing work?"
              answer="Élanor Caelure is not sold in tiers. Membership is extended by application and reviewed by the house. Once accepted, members receive the full atelier experience — every theme, every instrument, every refinement — under one considered standard. There are no hidden upsells, no checkout countdowns."
            />
            <FaqItem
              question="Can I use a video background on my page?"
              answer="Yes. A cinematic, looped video signature may be set behind your page. We recommend short, soft, and wordless footage — a quiet room, a slow gesture, a held breath — so the page sets the tone before a single link is read."
            />
            <FaqItem
              question="What are the rules around music and rights?"
              answer="You may attach a discreet score to your page. All tracks must be owned by you, properly licensed, or supplied through the house's cleared sonic library. Élanor Caelure does not permit unlicensed commercial music; pages in violation are quietly suspended until rights are confirmed."
            />
            <FaqItem
              question="How many links can I add?"
              answer="A page is a composition, not a directory. The house recommends restraint: five links for the curious, twenty for the committed, and unlimited for those who have made their page a true salon. The limit grows with your membership standing."
            />
          </div>
        </div>
      </section>

      {/* ============== ATELIER OF THE WEEK ============== */}
      {featuredAteliers[0] && (
        <section data-scrub className="sx-rise w-full border-t border-[#9C7E4E]/10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-6 flex items-baseline justify-between gap-6 flex-wrap">
            <div>
              <span className="text-[10px] uppercase tracking-[0.45em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_MONO_LABEL }}>
                — Atelier of the Week
              </span>
              <h2 className="mt-4 text-3xl lg:text-5xl font-normal text-[#2A2622] tracking-tight" style={{ fontFamily: FONT_DISPLAY }}>
                <em className="italic text-[#9C7E4E]">{featuredAteliers[0].name}</em>
                <span className="text-[#2A2622]/60"> — {featuredAteliers[0].tagline}</span>
              </h2>
            </div>
            <Link to="/showcase" className="text-[11px] uppercase tracking-[0.3em] text-[#2A2622]/60 hover:text-[#9C7E4E] transition-colors">
              See the Atelier →
            </Link>
          </div>
          <div className="relative py-10 border-y border-[#9C7E4E]/10 bg-gradient-to-b from-transparent via-[#9C7E4E]/[0.03] to-transparent">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F2EDE3] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#F2EDE3] to-transparent z-10" />
            <div className="flex whitespace-nowrap will-change-transform" style={{ animation: 'marquee 60s linear infinite' }}>
              {[...ateliers, ...ateliers, ...ateliers].map((a, i) => (
                <span
                  key={`${a.id}-${i}`}
                  className="inline-flex items-center gap-5 px-10 text-4xl lg:text-6xl font-normal tracking-tight text-[#2A2622]/80"
                  style={{ fontFamily: FONT_DISPLAY }}
                >
                  <span
                    className="inline-block h-3 w-3 rounded-full"
                    style={{ background: a.accent, boxShadow: `0 0 24px ${a.accent}` }}
                  />
                  {a.name}
                  <em className="text-[#9C7E4E]/60 italic text-2xl lg:text-3xl">— {a.house}</em>
                </span>
              ))}
            </div>
            <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.333%); } }`}</style>
          </div>
        </section>
      )}

      {/* ============== INVITATION ============== */}
      <section data-scrub className="sx-rise w-full border-t border-[#9C7E4E]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-28 lg:py-36 text-center">
          <span className="text-[10px] uppercase tracking-[0.45em] text-[#9C7E4E]/70" style={{ fontFamily: FONT_MONO_LABEL }}>
            — The Invitation
          </span>
          <h2 className="mt-8 text-4xl lg:text-7xl font-normal text-[#2A2622] tracking-tight leading-[1.0] max-w-4xl mx-auto" style={{ fontFamily: FONT_DISPLAY }}>
            Your link.<br />
            <em className="italic text-[#9C7E4E]">Your identity, perfected.</em>
          </h2>
          <Link
            to="/apply"
            className="mt-14 inline-flex items-center gap-3 px-10 py-5 bg-[#9C7E4E] text-[#F2EDE3] rounded-full hover:bg-[#2A2622] transition-colors tracking-wide"
          >
            Begin Your Page <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ============== FOOTER ============== */}
      <footer className="w-full border-t border-[#9C7E4E]/10 px-6 lg:px-12 py-12 bg-[#F2EDE3]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="" className="h-6 w-6" />
            <span className="text-[#2A2622] tracking-tight" style={{ fontFamily: FONT_MONO_LABEL }}>Élanor Caelure</span>
            <span className="text-xs text-[#2A2622]/40 ml-3">© 2026 — A Quiet Maison</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] uppercase tracking-[0.2em] text-[#2A2622]/50" style={{ fontFamily: FONT_MONO_LABEL }}>
            
            <Link to="/artists" className="hover:text-[#9C7E4E] transition-colors">Artists</Link>
            <a href="#faq" className="hover:text-[#9C7E4E] transition-colors">Questions</a>
            <Link to="/voidsounds?apply=true" className="hover:text-[#9C7E4E] transition-colors">Apply</Link>
            <Link to="/privacy-policy" className="hover:text-[#9C7E4E] transition-colors">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-[#9C7E4E] transition-colors">Terms</Link>
            <Link to="/refund-policy" className="hover:text-[#9C7E4E] transition-colors">Refund</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#9C7E4E]/10">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-7 text-left group"
        aria-expanded={open}
      >
        <span className="text-lg text-[#2A2622] tracking-tight pr-8" style={{ fontFamily: FONT_DISPLAY }}>
          {question}
        </span>
        <span className={`shrink-0 text-[#9C7E4E] transition-transform duration-500 ${open ? 'rotate-180' : ''}`}>
          <ChevronDown className="h-5 w-5" />
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="pb-8 text-sm text-[#2A2622]/65 leading-relaxed max-w-3xl">
          {answer}
        </p>
      </div>
    </div>
  );
};

const Cell = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="relative p-10 bg-[#F2EDE3] hover:bg-[#E9E1D1] transition-colors group">
    <div className="w-10 h-10 border border-[#9C7E4E]/30 text-[#9C7E4E] flex items-center justify-center mb-8 group-hover:border-[#9C7E4E] transition-colors">
      <div className="h-5 w-5 [&>svg]:h-5 [&>svg]:w-5">{icon}</div>
    </div>
    <h3 className="text-xl text-[#2A2622] mb-3 tracking-tight" style={{ fontFamily: FONT_DISPLAY }}>{title}</h3>
    <p className="text-sm text-[#2A2622]/55 leading-relaxed">{description}</p>
  </div>
);

const PriceCell = ({
  name, price, period, features, icon, popular,
}: {
  name: string; price: string; period: string; features: string[];
  icon: React.ReactNode; popular?: boolean;
}) => (
  <div className={`relative p-10 lg:p-12 ${popular ? 'bg-[#9C7E4E] text-[#F2EDE3]' : 'bg-[#F2EDE3] text-[#2A2622]'}`}>
    {popular && (
      <span className="absolute top-5 right-5 text-[9px] uppercase tracking-[0.25em] px-3 py-1 border border-[#F2EDE3]/30" style={{ fontFamily: FONT_MONO_LABEL }}>
        Recommended
      </span>
    )}
    <div className={`w-10 h-10 border flex items-center justify-center mb-8 ${popular ? 'border-[#F2EDE3]/40' : 'border-[#9C7E4E]/30 text-[#9C7E4E]'}`}>
      <div className="h-5 w-5 [&>svg]:h-5 [&>svg]:w-5">{icon}</div>
    </div>
    <h3 className={`text-xs uppercase tracking-[0.3em] mb-6 ${popular ? 'text-[#F2EDE3]/70' : 'text-[#9C7E4E]/70'}`} style={{ fontFamily: FONT_MONO_LABEL }}>{name}</h3>
    <div className="mb-10 flex items-baseline gap-1">
      <span className="text-6xl font-normal tracking-tight" style={{ fontFamily: FONT_DISPLAY }}>{price}</span>
      <span className={`text-sm ${popular ? 'text-[#F2EDE3]/60' : 'text-[#2A2622]/50'}`}>{period}</span>
    </div>
    <ul className="space-y-3.5">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-3 text-sm">
          <Check className={`h-4 w-4 mt-0.5 shrink-0 ${popular ? 'text-[#F2EDE3]' : 'text-[#9C7E4E]'}`} />
          <span className={popular ? 'text-[#F2EDE3]/85' : 'text-[#2A2622]/75'}>{f}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Landing;
