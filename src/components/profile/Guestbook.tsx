import { useCallback, useEffect, useState } from 'react';
import { z } from 'zod';
import { Link } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Feather, Trash2, EyeOff, Eye } from 'lucide-react';

interface Entry {
  id: string;
  author_name: string;
  author_user_id: string | null;
  message: string;
  status: string;
  created_at: string;
}

interface GuestbookProps {
  profileId: string;
  ownerUserId: string;
}

const entrySchema = z.object({
  author_name: z.string().trim().min(1, 'A name, please').max(60),
  message: z.string().trim().min(4, 'A little more, perhaps').max(500),
});

const timeAgo = (iso: string) => {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return 'moments ago';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(iso).toLocaleDateString();
};

/**
 * Private Correspondence — a quiet guestbook rendered on every profile.
 * Members may leave one signed note; the profile owner may hide or delete.
 */
const Guestbook = ({ profileId, ownerUserId }: GuestbookProps) => {
  const { user } = useAuth();
  const isOwner = user?.id === ownerUserId;

  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('guestbook_entries')
      .select('id, author_name, author_user_id, message, status, created_at')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false })
      .limit(50);
    setEntries((data as Entry[] | null) ?? []);
  }, [profileId]);

  useEffect(() => {
    load();
    const ch = supabase
      .channel(`guestbook:${profileId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'guestbook_entries', filter: `profile_id=eq.${profileId}` },
        () => load(),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [profileId, load]);

  const submit = async () => {
    if (!user) {
      toast({ title: 'A moment — sign in first', description: 'Correspondence is reserved for members.' });
      return;
    }
    const parsed = entrySchema.safeParse({ author_name: name, message });
    if (!parsed.success) {
      toast({ title: parsed.error.issues[0]?.message ?? 'Please review your note', variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('guestbook_entries').insert({
      profile_id: profileId,
      author_user_id: user.id,
      author_name: parsed.data.author_name,
      message: parsed.data.message,
    });
    setSubmitting(false);
    if (error) {
      toast({ title: 'Note not sent', description: error.message, variant: 'destructive' });
      return;
    }
    setMessage('');
    toast({ title: 'Left with care.' });
  };

  const setStatus = async (id: string, status: 'approved' | 'hidden') => {
    await supabase.from('guestbook_entries').update({ status }).eq('id', id);
  };
  const remove = async (id: string) => {
    await supabase.from('guestbook_entries').delete().eq('id', id);
  };

  const visible = entries.filter((e) => isOwner || e.status === 'approved');
  const shown = expanded ? visible : visible.slice(0, 4);

  return (
    <section className="mt-10 tilt-element">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#9C7E4E]/20" />
        <span className="text-[10px] uppercase tracking-[0.5em] text-muted-foreground/70">
          Private Correspondence
        </span>
        <span className="h-px flex-1 bg-[#9C7E4E]/20" />
      </div>

      <div className="rounded-2xl border border-[#9C7E4E]/15 bg-black/25 backdrop-blur-sm p-5 space-y-4">
        <p className="text-center text-[10px] uppercase tracking-[0.4em] text-[#9C7E4E]/60">
          {isOwner ? 'Notes addressed to you — visible only to you.' : 'Sealed for the recipient — only you and they will read this.'}
        </p>
        {visible.length === 0 && (
          <p className="text-center text-sm text-muted-foreground/70 italic">
            {isOwner ? 'No notes yet.' : 'Leave the first note. It stays between you two.'}
          </p>
        )}

        <ul className="space-y-3">
          {shown.map((e, i) => (
            <li
              key={e.id}
              className="group relative rounded-xl border border-[#9C7E4E]/10 bg-black/30 p-4 opacity-0 animate-fade-in"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'forwards' }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[#2A2622] tracking-wide">
                  {e.author_name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
                  {timeAgo(e.created_at)}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#2A2622]/80 leading-relaxed whitespace-pre-wrap">
                {e.message}
              </p>
              {(isOwner || e.author_user_id === user?.id) && (
                <div className="mt-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => setStatus(e.id, e.status === 'hidden' ? 'approved' : 'hidden')}
                      className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-[#9C7E4E] inline-flex items-center gap-1"
                    >
                      {e.status === 'hidden' ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                      {e.status === 'hidden' ? 'Show' : 'Hide'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(e.id)}
                    className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-red-300 inline-flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </div>
              )}
              {e.status === 'hidden' && (
                <span className="absolute top-2 right-2 text-[9px] uppercase tracking-[0.3em] text-red-300/70">
                  hidden
                </span>
              )}
            </li>
          ))}
        </ul>

        {visible.length > 4 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="w-full text-center text-[10px] uppercase tracking-[0.4em] text-muted-foreground hover:text-[#9C7E4E] transition-colors"
          >
            {expanded ? 'Show less' : `Read all (${visible.length})`}
          </button>
        )}

        {user ? (
          <div className="pt-2 border-t border-[#9C7E4E]/10 space-y-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              placeholder="Your name"
              className="w-full bg-transparent border-b border-[#9C7E4E]/20 py-2 text-sm text-[#2A2622] placeholder:text-muted-foreground/50 focus:outline-hidden focus:border-[#9C7E4E]/60 transition-colors"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder="Leave a note…"
              className="w-full bg-transparent border-b border-[#9C7E4E]/20 py-2 text-sm text-[#2A2622] placeholder:text-muted-foreground/50 focus:outline-hidden focus:border-[#9C7E4E]/60 transition-colors resize-none"
            />
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
                {message.length}/500
              </span>
              <Button
                type="button"
                onClick={submit}
                disabled={submitting}
                size="sm"
                className="gap-2"
              >
                <Feather className="h-3.5 w-3.5" />
                {submitting ? 'Sending…' : 'Leave note'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="pt-2 border-t border-[#9C7E4E]/10 text-center">
            <p className="text-xs text-muted-foreground/80">
              Correspondence is reserved for members.{' '}
              <Link to="/auth" className="text-[#9C7E4E] hover:underline">Sign in</Link>{' '}
              or{' '}
              <Link to="/apply" className="text-[#9C7E4E] hover:underline">apply</Link>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Guestbook;
