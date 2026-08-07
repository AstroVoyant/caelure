import { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { MessageCircle, Sparkles } from 'lucide-react';

interface GreetingSettingsProps {
  greetingEnabled: boolean;
  greetingMessage: string | null;
  onUpdate: (data: { greeting_enabled: boolean; greeting_message?: string | null }) => void;
}

const GreetingSettings = ({ greetingEnabled, greetingMessage, onUpdate }: GreetingSettingsProps) => {
  const [enabled, setEnabled] = useState(greetingEnabled);
  const [message, setMessage] = useState(greetingMessage || '');

  useEffect(() => {
    setEnabled(greetingEnabled);
    setMessage(greetingMessage || '');
  }, [greetingEnabled, greetingMessage]);

  const handleToggle = (checked: boolean) => {
    setEnabled(checked);
    onUpdate({ greeting_enabled: checked });
  };

  const handleSaveMessage = () => {
    onUpdate({ greeting_enabled: enabled, greeting_message: message || null });
  };

  const presetMessages = [
    "Welcome to my world ✨",
    "Hey there! 👋",
    "Enter the void...",
    "Thanks for visiting! 💜",
    "Let's connect! 🔗",
  ];

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center gap-3">
        <MessageCircle className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-display font-semibold text-foreground">Greeting Message</h3>
      </div>

      <p className="text-sm text-muted-foreground">
        When enabled, visitors will see a greeting overlay and must click to enter your page.
      </p>

      <div className="flex items-center justify-between">
        <Label htmlFor="greeting-toggle">Enable Greeting</Label>
        <Switch
          id="greeting-toggle"
          checked={enabled}
          onCheckedChange={handleToggle}
        />
      </div>

      {enabled && (
        <div className="space-y-4 animate-fade-in">
          <div className="space-y-2">
            <Label htmlFor="greeting-message">Custom Message</Label>
            <Input
              id="greeting-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Welcome to my page!"
              className="bg-secondary border-border"
              maxLength={100}
            />
            <p className="text-xs text-muted-foreground">{message.length}/100 characters</p>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Quick Presets
            </Label>
            <div className="flex flex-wrap gap-2">
              {presetMessages.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => setMessage(preset)}
                  className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleSaveMessage} className="w-full bg-primary text-primary-foreground">
            Save Greeting
          </Button>
        </div>
      )}
    </div>
  );
};

export default GreetingSettings;
