import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Loader2, Check, X, Sparkles, Mail, MapPin, Link2, Instagram, Briefcase } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

interface MembershipApplication {
  id: string;
  full_name: string;
  email: string;
  occupation: string | null;
  location: string | null;
  instagram_handle: string | null;
  portfolio_url: string | null;
  why_join: string;
  founding_interest: boolean;
  status: 'pending' | 'approved' | 'declined';
  review_notes: string | null;
  created_at: string;
  reviewed_at: string | null;
}

const MembershipApplicationsPanel = () => {
  const { user } = useAuth();
  const [apps, setApps] = useState<MembershipApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState<string | null>(null);
  const [selected, setSelected] = useState<MembershipApplication | null>(null);
  const [notes, setNotes] = useState('');
  const [filter, setFilter] = useState<'pending' | 'approved' | 'declined'>('pending');

  const fetchApps = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('membership_applications')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      toast({ title: 'Could not load applications', description: error.message, variant: 'destructive' });
    } else {
      setApps((data || []) as MembershipApplication[]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchApps(); }, []);

  const review = async (app: MembershipApplication, status: 'approved' | 'declined') => {
    if (!user) return;
    setActing(app.id);
    const { error } = await supabase
      .from('membership_applications')
      .update({
        status,
        review_notes: notes || app.review_notes,
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString(),
      })
      .eq('id', app.id);
    if (error) {
      toast({ title: 'Action failed', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: status === 'approved' ? 'Membership extended' : 'Application declined' });
      setSelected(null);
      setNotes('');
      fetchApps();
    }
    setActing(null);
  };

  const filtered = apps.filter((a) => a.status === filter);
  const counts = {
    pending: apps.filter((a) => a.status === 'pending').length,
    approved: apps.filter((a) => a.status === 'approved').length,
    declined: apps.filter((a) => a.status === 'declined').length,
  };

  return (
    <Card className="border-[#d4b787]/20">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 font-display tracking-wide">
              <Sparkles className="h-4 w-4 text-[#d4b787]" />
              Letters of Introduction
            </CardTitle>
            <CardDescription className="mt-1 italic">
              Each application is read in full. The House preserves its character through restraint.
            </CardDescription>
          </div>
          <div className="flex gap-1 rounded-full border border-[#d4b787]/20 p-1">
            {(['pending', 'approved', 'declined'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] rounded-full transition-colors ${
                  filter === s
                    ? 'bg-[#d4b787]/15 text-[#d4b787]'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {s} · {counts[s]}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-[#d4b787]" /></div>
        ) : filtered.length === 0 ? (
          <p className="text-center py-16 text-sm italic text-muted-foreground">
            No {filter} letters at the moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filtered.map((app) => (
              <button
                key={app.id}
                onClick={() => { setSelected(app); setNotes(app.review_notes || ''); }}
                className="text-left p-5 rounded-2xl border border-[#d4b787]/15 hover:border-[#d4b787]/40 bg-background/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg text-foreground tracking-wide">{app.full_name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{app.email}</p>
                  </div>
                  {app.founding_interest && (
                    <Badge variant="outline" className="border-[#d4b787]/40 text-[#d4b787] text-[9px] tracking-widest">
                      FOUNDING
                    </Badge>
                  )}
                </div>
                {app.occupation && (
                  <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
                    <Briefcase className="h-3 w-3" /> {app.occupation}
                  </p>
                )}
                <p className="text-sm text-muted-foreground mt-3 line-clamp-3 italic">"{app.why_join}"</p>
                <p className="text-[10px] tracking-widest uppercase text-muted-foreground/60 mt-4">
                  {new Date(app.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </button>
            ))}
          </div>
        )}
      </CardContent>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl tracking-wide">{selected.full_name}</DialogTitle>
                <DialogDescription className="flex items-center gap-2 text-xs">
                  <Mail className="h-3 w-3" /> {selected.email}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {selected.occupation && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Briefcase className="h-3.5 w-3.5" /> {selected.occupation}
                    </div>
                  )}
                  {selected.location && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {selected.location}
                    </div>
                  )}
                  {selected.instagram_handle && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Instagram className="h-3.5 w-3.5" /> {selected.instagram_handle}
                    </div>
                  )}
                  {selected.portfolio_url && (
                    <a href={selected.portfolio_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#d4b787] hover:underline">
                      <Link2 className="h-3.5 w-3.5" /> Portfolio
                    </a>
                  )}
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Letter</p>
                  <p className="text-sm whitespace-pre-wrap italic leading-relaxed border-l-2 border-[#d4b787]/30 pl-4">
                    "{selected.why_join}"
                  </p>
                </div>

                {selected.founding_interest && (
                  <Badge variant="outline" className="border-[#d4b787]/40 text-[#d4b787]">
                    <Sparkles className="h-3 w-3 mr-1" /> Interested in Founding Membership
                  </Badge>
                )}

                {selected.status === 'pending' && (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Private review notes</p>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Optional notes for the House records…"
                    />
                  </div>
                )}

                {selected.review_notes && selected.status !== 'pending' && (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Review notes</p>
                    <p className="text-sm text-muted-foreground">{selected.review_notes}</p>
                  </div>
                )}
              </div>

              {selected.status === 'pending' && (
                <DialogFooter className="gap-2">
                  <Button variant="outline" onClick={() => review(selected, 'declined')} disabled={acting === selected.id}>
                    {acting === selected.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4 mr-1" />}
                    Decline
                  </Button>
                  <Button
                    className="bg-[#d4b787] text-[#0a0a0a] hover:bg-[#e0c79a]"
                    onClick={() => review(selected, 'approved')}
                    disabled={acting === selected.id}
                  >
                    {acting === selected.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4 mr-1" />}
                    Extend Membership
                  </Button>
                </DialogFooter>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default MembershipApplicationsPanel;
