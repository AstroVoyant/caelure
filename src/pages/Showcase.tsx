import { useState } from 'react';
import { Link } from '@/lib/router-compat';
import Seo from '@/components/Seo';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { ATELIER_MOODS, type AtelierMood } from '@/data/ateliers';
import { useAteliers } from '@/hooks/useAteliers';
import { ArrowRight, Lock } from 'lucide-react';

const Showcase = () => {
  const [filter, setFilter] = useState<AtelierMood | 'all'>('all');
  const { ateliers } = useAteliers();
  const visible = ateliers.filter((a) => filter === 'all' || a.mood === filter);

  return (
    <>
      <Seo
        title="Atelier — Élanor Caelure"
        description="A curated collection of luxury page Ateliers — theme, decoration, and motif composed as a single gesture."
        path="/showcase"
      />
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-40 bg-background/80">
          <div className="container mx-auto px-6 py-5 flex items-center justify-between">
            <VoidLogo />
            <div className="flex items-center gap-3">
              <Link to="/" className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
                Maison
              </Link>
              <Link to="/auth">
                <Button variant="ghost" size="sm" className="text-xs tracking-widest uppercase">
                  Enter
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="container mx-auto px-6 pt-24 pb-16 max-w-5xl">
          <p className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            The House Collection — Volume I
          </p>
          <h1 className="font-display text-5xl md:text-7xl tracking-tight leading-[0.95] mb-8">
            Atelier.
            <br />
            <span className="italic font-light text-muted-foreground">Composed, never assembled.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Each Atelier is a curated composition — a theme, a motif, a cursor, a typeface — set by the House
            of <em>Élanor Caelure</em>. One gesture, an entire room. Each Atelier is reserved for a limited
            circle of members; once its seats are taken, it retires from circulation.
          </p>
        </section>

        {/* Filter rail */}
        <section className="container mx-auto px-6 mb-12">
          <div className="flex items-center justify-between flex-wrap gap-4 border-y border-border/40 py-4">
            <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              Filter — by mood
            </p>
            <div className="flex gap-1 p-1 rounded-full border border-border/60 bg-background/50">
              {ATELIER_MOODS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setFilter(m.id)}
                  className={`px-4 py-1.5 text-xs tracking-widest uppercase rounded-full transition-colors ${
                    filter === m.id
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Atelier grid */}
        <section className="container mx-auto px-6 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visible.map((a, i) => (
              <article
                key={a.id}
                className={`relative ${a.swatch} border rounded-3xl p-10 min-h-[420px] flex flex-col justify-between overflow-hidden group transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl`}
              >
                <div
                  className="absolute inset-x-0 top-0 h-px opacity-60"
                  style={{ background: `linear-gradient(90deg, transparent, ${a.accent}, transparent)` }}
                />

                <div>
                  <div className="flex items-start justify-between mb-10">
                    <div>
                      <p className="text-[10px] tracking-[0.4em] uppercase" style={{ color: a.accent }}>
                        N°{String(i + 1).padStart(2, '0')} · {a.house}
                      </p>
                      <h2
                        className="font-display text-3xl md:text-4xl mt-3 tracking-tight"
                        style={{ color: a.mood === 'ivory' ? '#0d0d0d' : '#f5f3ee' }}
                      >
                        {a.name}
                      </h2>
                    </div>
                    <span
                      className="text-[9px] tracking-[0.3em] uppercase px-2 py-1 border rounded-full"
                      style={{
                        color: a.accent,
                        borderColor: `${a.accent}55`,
                      }}
                    >
                      {a.tier.replace('_', ' ')}
                    </span>
                  </div>

                  <p
                    className="font-display italic text-xl md:text-2xl mb-6 leading-snug"
                    style={{ color: a.mood === 'ivory' ? '#1a1a1a' : '#e8e2d6' }}
                  >
                    "{a.tagline}"
                  </p>
                  <p
                    className="text-sm leading-relaxed max-w-md"
                    style={{ color: a.mood === 'ivory' ? '#4a4a4a' : '#9a948a' }}
                  >
                    {a.description}
                  </p>
                </div>

                <div className="flex items-end justify-between mt-10 pt-8 border-t" style={{ borderColor: `${a.accent}22` }}>
                  <dl className="grid grid-cols-3 gap-6 text-[10px] tracking-widest uppercase" style={{ color: a.mood === 'ivory' ? '#5a5a5a' : '#7d7770' }}>
                    <div>
                      <dt>Theme</dt>
                      <dd className="mt-1" style={{ color: a.accent }}>{a.theme}</dd>
                    </div>
                    <div>
                      <dt>Mark</dt>
                      <dd className="mt-1" style={{ color: a.accent }}>{a.name_decoration}</dd>
                    </div>
                    <div>
                      <dt>Halo</dt>
                      <dd className="mt-1" style={{ color: a.accent }}>{a.avatar_decoration}</dd>
                    </div>
                  </dl>
                  <Link to="/admin">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-2 text-xs tracking-widest uppercase"
                      style={{ color: a.mood === 'ivory' ? '#0d0d0d' : '#f5f3ee' }}
                    >
                      Apply <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <div className="text-center py-24 text-muted-foreground">
              <Lock className="h-6 w-6 mx-auto mb-3 opacity-40" />
              <p className="text-sm">No ateliers in this mood.</p>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="border-t border-border/40 py-12">
          <div className="container mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
            <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              Élanor Caelure · A House by Élanor
            </p>
            <Link to="/" className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground">
              Return to Maison
            </Link>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Showcase;
