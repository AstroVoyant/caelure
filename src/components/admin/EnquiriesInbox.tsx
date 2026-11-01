import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Loader2, MailOpen, Trash2 } from 'lucide-react';
import { haptic } from '@/lib/haptics';
import { toast } from '@/hooks/use-toast';

interface Enquiry {
  id: string;
  sender_name: string;
  sender_email: string;
  organisation: string | null;
  category: string | null;
  message: string;
  status: string;
  created_at: string;
}

interface EnquiriesInboxProps {
  profileId: string;
}

const EnquiriesInbox = ({ profileId }: EnquiriesInboxProps) => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = useCallback(async () => {
    if (!profileId) return;
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false });
    if (error) {
      toast({ title: 'Could not open the inbox', variant: 'destructive' });
    } else {
      setEnquiries((data as Enquiry[]) || []);
    }
    setLoading(false);
  }, [profileId]);

  useEffect(() => { fetchEnquiries(); }, [fetchEnquiries]);

  const setStatus = async (id: string, status: string) => {
    haptic('light');
    const { error } = await supabase.from('enquiries').update({ status }).eq('id', id);
    if (!error) setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const remove = async (id: string) => {
    haptic('warning');
    const { error } = await supabase.from('enquiries').delete().eq('id', id);
    if (!error) setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const unread = enquiries.filter((e) => e.status === 'new').length;

  if (loading) {
    return (
      <div className="glass-card flex items-center justify-center p-10">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-5">
      <div className="flex items-baseline justify-between">
        <div>
          <p className="lux-eyebrow">Private</p>
          <h2 className="font-serif-display text-xl text-foreground">Enquiries</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          {enquiries.length === 0 ? 'No letters yet' : `${unread} unread of ${enquiries.length}`}
        </p>
      </div>

      {enquiries.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Press, business, and personal letters arrive here once your desk is open.
        </p>
      ) : (
        <div className="space-y-3">
          {enquiries.map((e) => (
            <article
              key={e.id}
              className={`rounded-lg border p-4 ${
                e.status === 'new' ? 'border-primary/40 bg-primary/5' : 'border-border/60'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {e.sender_name}
                    {e.organisation ? <span className="text-muted-foreground"> · {e.organisation}</span> : null}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {e.category || 'General'} · {new Date(e.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-1">
                  {e.status === 'new' && (
                    <Button variant="ghost" size="sm" onClick={() => setStatus(e.id, 'read')} aria-label="Mark as read">
                      <MailOpen className="h-4 w-4" />
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => remove(e.id)} aria-label="Delete enquiry">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-foreground/90">{e.message}</p>
              <a
                href={`mailto:${e.sender_email}`}
                className="mt-2 inline-block text-xs text-primary underline-offset-4 hover:underline"
              >
                Reply to {e.sender_email}
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default EnquiriesInbox;
