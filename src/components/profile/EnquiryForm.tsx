import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { haptic } from '@/lib/haptics';

const CATEGORIES = ['Press', 'Business', 'Personal', 'Other'] as const;

interface EnquiryFormProps {
  profileId: string;
  note?: string | null;
}

const EnquiryForm = ({ profileId, note }: EnquiryFormProps) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Press');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    haptic('light');
    setError(null);

    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please complete name, email, and message.');
      return;
    }

    setSubmitting(true);
    const { error: insertError } = await supabase.from('enquiries').insert({
      profile_id: profileId,
      sender_name: senderName.trim(),
      sender_email: senderEmail.trim(),
      organisation: organisation.trim() || null,
      category,
      message: message.trim(),
      status: 'new',
    });
    setSubmitting(false);

    if (insertError) {
      setError('The desk could not receive your letter. Please try again.');
      return;
    }
    haptic('success');
    setSent(true);
  };

  return (
    <section className="mt-10 w-full">
      <div className="mb-6 text-center">
        <p className="lux-eyebrow">Correspondence</p>
        <h3 className="font-serif-display text-xl text-foreground">Press &amp; Enquiries Desk</h3>
        {note && <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">{note}</p>}
      </div>

      {sent ? (
        <div className="lux-card p-8 text-center">
          <p className="font-serif-display text-lg text-foreground">Your letter has been received.</p>
          <p className="mt-2 text-sm text-muted-foreground">A reply will follow in due course.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="lux-card space-y-4 p-6 text-left">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="enq-name">Name</Label>
              <Input
                id="enq-name"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="bg-secondary border-border"
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enq-email">Email</Label>
              <Input
                id="enq-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                className="bg-secondary border-border"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="enq-org">Organisation <span className="text-muted-foreground">(optional)</span></Label>
              <Input
                id="enq-org"
                value={organisation}
                onChange={(e) => setOrganisation(e.target.value)}
                className="bg-secondary border-border"
                autoComplete="organization"
              />
            </div>
            <div className="space-y-2">
              <Label>Nature of enquiry</Label>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => { haptic('selection'); setCategory(c); }}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                      category === c
                        ? 'border-primary/60 bg-primary/10 text-foreground'
                        : 'border-border/60 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="enq-message">Message</Label>
            <Textarea
              id="enq-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="bg-secondary border-border resize-none"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary text-primary-foreground"
          >
            {submitting ? 'Sending…' : 'Send to the desk'}
          </Button>
        </form>
      )}
    </section>
  );
};

export default EnquiryForm;
