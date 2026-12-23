import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Profile } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Download, Copy, Share2, QrCode } from 'lucide-react';

interface QRCodeShareProps {
  profile: Profile;
}

const QRCodeShare = ({ profile }: QRCodeShareProps) => {
  const [qrColor, setQrColor] = useState('#8b5cf6');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(200);

  const profileUrl = profile.username 
    ? `${window.location.origin}/${profile.username}`
    : null;

  const handleDownload = () => {
    const svg = document.getElementById('profile-qr-code');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = size * 2;
      canvas.height = size * 2;
      ctx?.drawImage(img, 0, 0, size * 2, size * 2);
      
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `${profile.username || 'profile'}-qr-code.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    toast({ title: 'QR Code downloaded!' });
  };

  const handleCopyLink = async () => {
    if (!profileUrl) return;
    await navigator.clipboard.writeText(profileUrl);
    toast({ title: 'Profile link copied!' });
  };

  const handleShare = async () => {
    if (!profileUrl) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.display_name}'s Void Links`,
          text: 'Check out my Void Links profile!',
          url: profileUrl,
        });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      handleCopyLink();
    }
  };

  if (!profile.username) {
    return (
      <div className="glass-card p-6 text-center">
        <QrCode className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
        <h3 className="text-lg font-display font-semibold text-foreground mb-2">QR Code Sharing</h3>
        <p className="text-muted-foreground text-sm mb-4">
          Set up your username first to generate a shareable QR code for your profile.
        </p>
        <Button variant="outline" disabled>
          Claim Username First
        </Button>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-foreground">QR Code</h3>
        <Button variant="ghost" size="sm" onClick={handleShare}>
          <Share2 className="h-4 w-4 mr-1" />
          Share
        </Button>
      </div>

      {/* QR Code Display */}
      <div className="flex justify-center p-6 bg-secondary/30 rounded-xl">
        <div className="p-4 rounded-lg" style={{ backgroundColor: bgColor }}>
          <QRCodeSVG
            id="profile-qr-code"
            value={profileUrl ?? ''}
            size={size}
            fgColor={qrColor}
            bgColor={bgColor}
            level="H"
            includeMargin={false}
          />
        </div>
      </div>

      {/* Profile URL */}
      <div className="space-y-2">
        <Label>Profile URL</Label>
        <div className="flex gap-2">
          <Input
            value={profileUrl ?? ''}
            readOnly
            className="bg-secondary text-sm"
          />
          <Button variant="outline" size="icon" onClick={handleCopyLink}>
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Customization */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>QR Color</Label>
          <div className="flex gap-2">
            <Input
              type="color"
              value={qrColor}
              onChange={(e) => setQrColor(e.target.value)}
              className="h-10 w-14 p-1 cursor-pointer"
            />
            <Input
              value={qrColor}
              onChange={(e) => setQrColor(e.target.value)}
              className="bg-secondary flex-1 text-sm"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Background</Label>
          <div className="flex gap-2">
            <Input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-14 p-1 cursor-pointer"
            />
            <Input
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="bg-secondary flex-1 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Size Presets */}
      <div className="space-y-2">
        <Label>Size</Label>
        <div className="flex gap-2">
          {[150, 200, 250, 300].map((s) => (
            <Button
              key={s}
              variant={size === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSize(s)}
            >
              {s}px
            </Button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button onClick={handleDownload} className="flex-1 bg-primary text-primary-foreground">
          <Download className="h-4 w-4 mr-2" />
          Download PNG
        </Button>
        <Button variant="outline" onClick={handleCopyLink}>
          <Copy className="h-4 w-4 mr-2" />
          Copy Link
        </Button>
      </div>
    </div>
  );
};

export default QRCodeShare;