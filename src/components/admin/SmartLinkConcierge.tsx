import { useMemo, useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SocialLink } from '@/types/database';
import { toast } from '@/hooks/use-toast';

interface LinkSignal {
  link_id: string;
  total_clicks: number;
  clicks_this_week: number;
}

interface SmartLinkConciergeProps {
  links: SocialLink[];
  analytics: LinkSignal[];
  onApply: (links: SocialLink[]) => void | Promise<void>;
}

const SmartLinkConcierge = ({ links, analytics, onApply }: SmartLinkConciergeProps) => {
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const recommendation = useMemo(() => {
    const signals = new Map(analytics.map((item) => [item.link_id, item]));
    return [...links].sort((a, b) => {
      const aSignal = signals.get(a.id);
      const bSignal = signals.get(b.id);
      const aScore = (aSignal?.clicks_this_week ?? 0) * 4 + (aSignal?.total_clicks ?? 0);
      const bScore = (bSignal?.clicks_this_week ?? 0) * 4 + (bSignal?.total_clicks ?? 0);
      return bScore - aScore || a.display_order - b.display_order;
    });
  }, [analytics, links]);

  const hasSignals = analytics.some((item) => item.total_clicks > 0);
  const hasChange = recommendation.some((link, index) => link.id !== links[index]?.id);
  const topLink = recommendation[0];

  if (links.length < 2 || !hasSignals) return null;

  const applyRecommendation = async () => {
    setApplying(true);
    try {
      await onApply(recommendation);
      setApplied(true);
      toast({ title: 'Concierge order applied' });
    } finally {
      setApplying(false);
    }
  };

  return (
    <section className="relative overflow-hidden border border-primary/20 bg-card px-5 py-5 sm:px-6" aria-labelledby="concierge-title">
      <div className="absolute inset-y-0 left-0 w-px bg-primary/70" aria-hidden />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em]">Smart Link Concierge</span>
          </div>
          <h3 id="concierge-title" className="text-xl text-foreground">
            {hasChange ? 'A stronger order is ready.' : 'Your links are already well placed.'}
          </h3>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            {hasChange && topLink
              ? `Recent attention suggests placing “${topLink.label || topLink.platform}” first. Nothing changes until you approve.`
              : 'Current visitor attention supports the order you have chosen.'}
          </p>
        </div>
        {hasChange && !applied && (
          <Button onClick={applyRecommendation} disabled={applying} variant="lux" className="shrink-0 gap-2">
            {applying ? 'Arranging' : 'Apply order'}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        )}
        {applied && (
          <span className="flex shrink-0 items-center gap-2 text-sm text-primary">
            <Check className="h-4 w-4" aria-hidden /> Applied
          </span>
        )}
      </div>
    </section>
  );
};

export default SmartLinkConcierge;