import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Check, X, Loader2, Copy, ExternalLink } from 'lucide-react';
import type { Profile } from '@/types/database';

interface UsernameSettingsProps {
  profile: Profile;
  onUpdateProfile: (updates: Partial<Profile>) => void;
}

const UsernameSettings = ({ profile, onUpdateProfile }: UsernameSettingsProps) => {
  const [username, setUsername] = useState(profile.username || '');
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);

  const profileUrl = username 
    ? `${window.location.origin}/${username}`
    : null;

  useEffect(() => {
    setUsername(profile.username || '');
    setAvailable(profile.username ? true : null);
  }, [profile.username]);

  const checkAvailability = async (value: string) => {
    if (!value || value.length < 3) {
      setAvailable(null);
      return;
    }

    // Validate format
    const validFormat = /^[a-zA-Z0-9_-]+$/.test(value);
    if (!validFormat) {
      setAvailable(false);
      return;
    }

    // Reserved usernames
    const reserved = ['admin', 'api', 'auth', 'demo', 'app', 'www', 'voidlinks', 'settings'];
    if (reserved.includes(value.toLowerCase())) {
      setAvailable(false);
      return;
    }

    setChecking(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .eq('username', value.toLowerCase())
        .neq('id', profile.id)
        .maybeSingle();

      if (error) throw error;
      setAvailable(!data);
    } catch (error) {
      console.error('Error checking username:', error);
      setAvailable(null);
    } finally {
      setChecking(false);
    }
  };

  const handleUsernameChange = (value: string) => {
    const sanitized = value.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    setUsername(sanitized);
    setAvailable(null);

    // Debounce the availability check
    const timeoutId = setTimeout(() => checkAvailability(sanitized), 500);
    return () => clearTimeout(timeoutId);
  };

  const handleSave = async () => {
    if (!available || !username) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ username: username.toLowerCase() })
        .eq('id', profile.id);

      if (error) throw error;

      onUpdateProfile({ username: username.toLowerCase() });
      toast({ title: 'Username saved successfully!' });
    } catch (error: any) {
      if (error.code === '23505') {
        toast({ title: 'This username is already taken', variant: 'destructive' });
      } else {
        toast({ title: 'Failed to save username', variant: 'destructive' });
      }
    } finally {
      setSaving(false);
    }
  };

  const copyToClipboard = () => {
    if (profileUrl) {
      navigator.clipboard.writeText(profileUrl);
      toast({ title: 'Link copied to clipboard!' });
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div>
        <h3 className="text-lg font-display font-semibold text-foreground mb-2">Your Profile URL</h3>
        <p className="text-sm text-muted-foreground">
          Claim your unique username to get a shareable profile link
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                @
              </span>
              <Input
                id="username"
                value={username}
                onChange={(e) => handleUsernameChange(e.target.value)}
                className="bg-secondary border-border pl-8"
                placeholder="yourname"
                maxLength={30}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {checking && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                {!checking && available === true && <Check className="h-4 w-4 text-green-500" />}
                {!checking && available === false && <X className="h-4 w-4 text-destructive" />}
              </div>
            </div>
            <Button
              onClick={handleSave}
              disabled={!available || saving || username === profile.username}
              className="bg-primary text-primary-foreground"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
            </Button>
          </div>
          {available === false && (
            <p className="text-sm text-destructive">
              This username is not available or invalid
            </p>
          )}
          {username && username.length < 3 && (
            <p className="text-sm text-muted-foreground">
              Username must be at least 3 characters
            </p>
          )}
        </div>

        {profile.username && profileUrl && (
          <div className="p-4 bg-secondary/50 rounded-lg space-y-3">
            <Label className="text-muted-foreground">Your Profile Link</Label>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-sm bg-background px-3 py-2 rounded-sm border border-border overflow-hidden text-ellipsis">
                {profileUrl}
              </code>
              <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                <Copy className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={profileUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsernameSettings;
