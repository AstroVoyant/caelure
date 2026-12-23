import { QRCodeSVG } from 'qrcode.react';
import { Profile } from '@/types/database';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Download, Share2, IdCard } from 'lucide-react';
import { haptic } from '@/lib/haptics';

interface CallingCardProps {
  profile: Profile;
}

const SITE = 'https://voidlinks.netlify.app';

const CallingCard = ({ profile }: CallingCardProps) => {
  const url = profile.username ? `${SITE}/${profile.username}` : null;

  const buildVCard = () => {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${profile.display_name}`,
      `N:${profile.display_name.split(' ').slice(-1)[0] || profile.display_name};${profile.display_name.split(' ')[0]};;;`,
      profile.bio ? `NOTE:${profile.bio.replace(/\n/g, '\\n')}` : null,
      url ? `URL:${url}` : null,
      profile.avatar_url ? `PHOTO;VALUE=URI:${profile.avatar_url}` : null,
      `ORG:Élanor Caelure`,
      'END:VCARD',
    ].filter(Boolean);
    return lines.join('\r\n');
  };

  const downloadVCard = () => {
    if (!url) return;
    haptic('light');
    const blob = new Blob([buildVCard()], { type: 'text/vcard;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${profile.username || 'calling-card'}.vcf`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast({ title: 'Calling card saved — open it to add the contact.' });
  };

  const share = async () => {
    if (!url) return;
    haptic('light');
    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.display_name,
          text: `${profile.display_name} — Élanor Caelure`,
          url,
        });
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast({ title: 'Card link copied.' });
    }
  };

  if (!profile.username) {
    return (
      <div className="glass-card p-6 text-center">
        <IdCard className="mx-auto mb-3 h-10 w-10 text-muted-foreground opacity-50" />
        <h3 className="font-serif-display text-lg text-foreground">Digital Calling Card</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Claim your username first and your card will be engraved here.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-5">
      <div>
        <p className="lux-eyebrow">Introductions</p>
        <h3 className="font-serif-display text-lg text-foreground">Digital Calling Card</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          A card guests can scan or save to their phone — no app, no ceremony.
        </p>
      </div>

      <div className="flex items-center gap-5 rounded-xl border border-border/60 bg-secondary/30 p-5">
        <div className="rounded-lg bg-[#faf7f2] p-2.5 shadow-xs">
          <QRCodeSVG value={url ?? ''} size={96} fgColor="#1a1714" bgColor="#faf7f2" level="M" />
        </div>
        <div className="min-w-0">
          <p className="font-serif-display text-lg text-foreground truncate">{profile.display_name}</p>
          <p className="text-xs text-muted-foreground">@{profile.username}</p>
          <p className="mt-2 text-[11px] text-muted-foreground line-clamp-2">{profile.bio || 'Élanor Caelure'}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={downloadVCard} className="flex-1 bg-primary text-primary-foreground">
          <Download className="mr-2 h-4 w-4" />
          Save contact card
        </Button>
        <Button variant="outline" onClick={share}>
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>
    </div>
  );
};

export default CallingCard;
