import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Copy, RefreshCw, Check } from 'lucide-react';
import { haptic } from '@/lib/haptics';
import type { Profile } from '@/types/database';

interface DiscretionPanelProps {
  profile: Profile;
  onUpdate: (updates: Partial<Profile>) => Promise<void> | void;
}

const DiscretionPanel = ({ profile, onUpdate }: DiscretionPanelProps) => {
  const [note, setNote] = useState(profile.enquiries_note || '');
  const [regenerating, setRegenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const publicUrl = profile.username
    ? `${window.location.origin}/${profile.username}`
    : null;
  const previewUrl = publicUrl && profile.preview_token
    ? `${publicUrl}?key=${profile.preview_token}`
    : null;

  const copyPreview = async () => {
    if (!previewUrl) return;
    haptic('light');
    await navigator.clipboard.writeText(previewUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const regenerate = async () => {
    haptic('medium');
    setRegenerating(true);
    await onUpdate({ preview_token: crypto.randomUUID() });
    setRegenerating(false);
  };

  const toggles: Array<{
    key: 'invite_only' | 'allow_search_indexing' | 'hide_view_counts' | 'enquiries_enabled';
    label: string;
    description: string;
    checked: boolean;
  }> = [
    {
      key: 'invite_only',
      label: 'Invited viewers only',
      description: 'Your page opens for you and guests holding your private key. Everyone else sees a closed door.',
      checked: !!profile.invite_only,
    },
    {
      key: 'allow_search_indexing',
      label: 'Appear in search engines',
      description: 'When off, search engines are politely asked to keep this page out of their indexes.',
      checked: profile.allow_search_indexing !== false,
    },
    {
      key: 'hide_view_counts',
      label: 'Keep visitor numbers private',
      description: 'Visitor counts stay in your analytics and are never shown on the page.',
      checked: !!profile.hide_view_counts,
    },
    {
      key: 'enquiries_enabled',
      label: 'Press & enquiries desk',
      description: 'Allow press, business, and personal letters to reach your private inbox.',
      checked: !!profile.enquiries_enabled,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 space-y-5">
        <div>
          <p className="lux-eyebrow">Discretion</p>
          <h2 className="font-serif-display text-xl text-foreground">Who may see this page</h2>
        </div>

        {toggles.map((t) => (
          <div key={t.key} className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">{t.label}</p>
              <p className="text-xs text-muted-foreground max-w-md">{t.description}</p>
            </div>
            <Switch
              checked={t.checked}
              onCheckedChange={(v) => { haptic('selection'); onUpdate({ [t.key]: v }); }}
              className="shrink-0 mt-0.5"
            />
          </div>
        ))}
      </div>

      <div className="glass-card p-6 space-y-4">
        <h3 className="font-serif-display text-lg text-foreground">Private preview key</h3>
        <p className="text-xs text-muted-foreground">
          Guests you invite use this link. Anyone without it sees a closed door while “Invited viewers only” is on.
        </p>
        <div className="flex gap-2">
          <Input
            value={previewUrl || 'Claim your username first'}
            readOnly
            className="bg-secondary text-xs"
          />
          <Button variant="outline" size="icon" onClick={copyPreview} disabled={!previewUrl} aria-label="Copy private preview link">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </Button>
          <Button variant="outline" size="icon" onClick={regenerate} disabled={regenerating || !profile.username} aria-label="Renew private key">
            <RefreshCw className={`h-4 w-4 ${regenerating ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground">Renewing the key closes the old one immediately.</p>
      </div>

      <div className="glass-card p-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="enq-note">A word for your correspondents</Label>
          <Textarea
            id="enq-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="e.g. Serious enquiries only, please."
            className="bg-secondary border-border resize-none"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => { haptic('light'); onUpdate({ enquiries_note: note.trim() || null }); }}
        >
          Save note
        </Button>
      </div>
    </div>
  );
};

export default DiscretionPanel;
