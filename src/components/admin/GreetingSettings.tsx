import { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { MessageCircle, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { UserTier } from '@/types/database';

interface GreetingSettingsProps {
  greetingMessage: string | null;
  greetingEnabled: boolean;
  onSave: (message: string | null, enabled: boolean) => void;
  userTier?: UserTier;
}

const GreetingSettings = ({
  greetingMessage,
  greetingEnabled,
  onSave,
  userTier = 'free',
}: GreetingSettingsProps) => {
  const [message, setMessage] = useState(greetingMessage || '');
  const [enabled, setEnabled] = useState(greetingEnabled);
  const [hasChanges, setHasChanges] = useState(false);

  const isPremium = userTier !== 'free';

  useEffect(() => {
    const messageChanged = message !== (greetingMessage || '');
    const enabledChanged = enabled !== greetingEnabled;
    setHasChanges(messageChanged || enabledChanged);
  }, [message, enabled, greetingMessage, greetingEnabled]);

  const handleSave = () => {
    onSave(message || null, enabled);
    setHasChanges(false);
  };

  if (!isPremium) {
    return (
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-display font-semibold text-foreground">Visitor Greeting</h3>
          </div>
          <Lock className="h-4 w-4 text-muted-foreground" />
        </div>

        <p className="text-sm text-muted-foreground">
          Welcome your visitors with a personalized greeting message when they land on your page.
        </p>

        <div className="bg-secondary/30 rounded-lg p-4 text-center">
          <p className="text-muted-foreground text-sm mb-3">
            This feature is available for Premium users
          </p>
          <Link to="/upgrade">
            <Button size="sm" className="bg-gradient-glow">
              Upgrade to Premium
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-display font-semibold text-foreground">Visitor Greeting</h3>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="greeting-toggle" className="text-sm text-muted-foreground">
            {enabled ? 'Enabled' : 'Disabled'}
          </Label>
          <Switch
            id="greeting-toggle"
            checked={enabled}
            onCheckedChange={setEnabled}
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Welcome your visitors with a personalized greeting message when they land on your page.
      </p>

      <div className="space-y-2">
        <Label htmlFor="greeting-message">Greeting Message</Label>
        <Input
          id="greeting-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Thanks for visiting my page! Feel free to explore my links."
          maxLength={150}
          className="bg-secondary border-border"
          disabled={!enabled}
        />
        <p className="text-xs text-muted-foreground text-right">
          {message.length}/150 characters
        </p>
      </div>

      {/* Preview */}
      {enabled && message && (
        <div className="bg-secondary/30 rounded-lg p-4 space-y-2">
          <Label className="text-xs text-muted-foreground">Preview</Label>
          <div className="glass-card p-3 relative">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-glow" />
            <p className="text-xs text-muted-foreground">Welcome! 👋</p>
            <p className="text-sm text-foreground">{message}</p>
          </div>
        </div>
      )}

      {hasChanges && (
        <Button onClick={handleSave} className="w-full bg-gradient-glow">
          Save Greeting
        </Button>
      )}
    </div>
  );
};

export default GreetingSettings;
