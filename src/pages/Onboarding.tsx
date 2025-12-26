import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import VoidLogo from '@/components/VoidLogo';
import ThemeSelector from '@/components/admin/ThemeSelector';
import type { LinkTheme } from '@/types/database';
import { ArrowRight, ArrowLeft, Loader2, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<LinkTheme>('void');
  const [saving, setSaving] = useState(false);
  
  const { user } = useAuth();
  const { updateProfile } = useProfile();
  const navigate = useNavigate();

  const totalSteps = 3;

  const handleNext = () => {
    if (step === 1 && !displayName.trim()) {
      toast({ title: 'Please enter your display name', variant: 'destructive' });
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleComplete = async () => {
    setSaving(true);
    try {
      await updateProfile({
        display_name: displayName.trim() || 'New User',
        bio: bio.trim() || 'Your bio here...',
        theme: selectedTheme,
        onboarding_completed: true,
      });
      toast({ title: 'Welcome to Void Links!' });
      navigate('/admin');
    } catch (error) {
      toast({ title: 'Failed to save profile', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    navigate('/auth');
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 void-pattern">
      <div className="w-full max-w-lg">
        <div className="flex justify-center mb-8">
          <VoidLogo />
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i + 1 <= step 
                  ? 'w-12 bg-gradient-glow' 
                  : 'w-8 bg-secondary'
              }`}
            />
          ))}
        </div>

        <div className="glass-card p-8">
          {step === 1 && (
            <div className="space-y-6 animate-fade-up">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-display font-bold text-foreground mb-2">
                  Welcome! Let's set up your profile
                </h1>
                <p className="text-muted-foreground">
                  What should we call you?
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    id="displayName"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your name or brand"
                    className="bg-secondary border-border text-lg py-6"
                    autoFocus
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-up">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-display font-bold text-foreground mb-2">
                  Tell the world about yourself
                </h1>
                <p className="text-muted-foreground">
                  Write a short bio for your page
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Digital creator, developer, artist..."
                    className="bg-secondary border-border min-h-[120px] resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fade-up">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-display font-bold text-foreground mb-2">
                  Choose your style
                </h1>
                <p className="text-muted-foreground">
                  Pick a theme that matches your vibe
                </p>
              </div>

              <ThemeSelector
                currentTheme={selectedTheme}
                onThemeChange={setSelectedTheme}
              />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            {step > 1 ? (
              <Button
                variant="ghost"
                onClick={handleBack}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            ) : (
              <div />
            )}

            {step < totalSteps ? (
              <Button
                onClick={handleNext}
                className="bg-gradient-glow hover:opacity-90"
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={saving}
                className="bg-gradient-glow hover:opacity-90"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    Complete Setup
                    <Check className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Skip Button */}
        <div className="text-center mt-6">
          <button
            onClick={() => {
              updateProfile({ onboarding_completed: true });
              navigate('/admin');
            }}
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;