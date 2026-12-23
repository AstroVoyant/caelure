import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from '@/lib/router-compat';
import Seo from '@/components/Seo';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import VoidLogo from '@/components/VoidLogo';
import { Eye, EyeOff, Loader2, ArrowLeft, Mail } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { z } from 'zod';

const emailSchema = z.string().email('Please enter a valid email address');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');

type AuthMode = 'login' | 'signup' | 'forgot-password' | 'reset-password' | 'claim';
type UserType = 'artist' | 'gamer' | 'casual' | 'business';

const userTypeOptions: { value: UserType; label: string; icon: string; description: string }[] = [
  { value: 'casual', label: 'Casual User', icon: '👋', description: 'Just exploring and sharing links' },
  { value: 'artist', label: 'Artist', icon: '🎨', description: 'Musician, designer, or creator' },
  { value: 'gamer', label: 'Gamer', icon: '🎮', description: 'Streamer or gaming enthusiast' },
  { value: 'business', label: 'Business', icon: '💼', description: 'Brand, company, or professional' },
];

const Auth = () => {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [userType, setUserType] = useState<UserType>('casual');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string | undefined;
    password?: string | undefined;
    confirmPassword?: string | undefined;
  }>({});
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [claimVerified, setClaimVerified] = useState(false);
  const [claimSent, setClaimSent] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);
  
  const { signIn, signUp, user } = useAuth();

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const { error } = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (error) {
        toast({ title: error.message || 'Failed to sign in with Google', variant: 'destructive' });
      }
    } catch (error: any) {
      toast({ title: error.message || 'An unexpected error occurred', variant: 'destructive' });
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    setAppleLoading(true);
    try {
      const { error } = await lovable.auth.signInWithOAuth("apple", {
        redirect_uri: window.location.origin,
      });
      if (error) {
        toast({ title: error.message || 'Failed to sign in with Apple', variant: 'destructive' });
      }
    } catch (error: any) {
      toast({ title: error.message || 'An unexpected error occurred', variant: 'destructive' });
    } finally {
      setAppleLoading(false);
    }
  };
  const navigate = useNavigate();

  useEffect(() => {
    // Check if this is a password reset flow
    const type = searchParams.get('type');
    const accessToken = searchParams.get('access_token');
    
    if (type === 'recovery' || accessToken) {
      setMode('reset-password');
    }
  }, [searchParams]);

  useEffect(() => {
    if (user && mode !== 'reset-password') {
      navigate('/onboarding');
    }
  }, [user, navigate, mode]);

  const validateForm = () => {
    const newErrors: {
      email?: string | undefined;
      password?: string | undefined;
      confirmPassword?: string | undefined;
    } = {};
    
    if (mode !== 'reset-password') {
      try {
        emailSchema.parse(email);
      } catch (e) {
        if (e instanceof z.ZodError) {
          newErrors.email = e.errors[0]?.message ?? 'Please enter a valid email address';
        }
      }
    }

    if (mode !== 'forgot-password') {
      try {
        passwordSchema.parse(password);
      } catch (e) {
        if (e instanceof z.ZodError) {
          newErrors.password = e.errors[0]?.message ?? 'Please enter a valid password';
        }
      }
    }

    if (mode === 'reset-password' && password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleForgotPassword = async () => {
    try {
      emailSchema.parse(email);
    } catch (e) {
      if (e instanceof z.ZodError) {
        setErrors({ email: e.errors[0]?.message ?? 'Please enter a valid email address' });
        return;
      }
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth?type=recovery`,
      });

      if (error) throw error;

      setResetEmailSent(true);
      toast({ title: 'Password reset email sent! Check your inbox.' });
    } catch (error: any) {
      toast({ title: error.message || 'Failed to send reset email', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });

      if (error) throw error;

      toast({ title: 'Password updated successfully!' });
      navigate('/admin');
    } catch (error: any) {
      toast({ title: error.message || 'Failed to update password', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleClaimCheck = async () => {
    try {
      emailSchema.parse(email);
    } catch (e) {
      if (e instanceof z.ZodError) {
        setErrors({ email: e.errors[0]?.message ?? 'Please enter a valid email address' });
        return;
      }
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.rpc('is_membership_approved', { _email: email });
      if (error) throw error;
      if (data) {
        setClaimVerified(true);
        toast({ title: 'Your application is approved.', description: 'Choose a password to enter the House.' });
      } else {
        toast({
          title: 'No approved application found for this address.',
          description: 'Applications are reviewed by hand. You will hear from the House.',
          variant: 'destructive',
        });
      }
    } catch (err: any) {
      toast({ title: err.message || 'Could not verify your application', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleClaimCreate = async () => {
    if (!validateForm()) return;
    if (password !== confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }
    setLoading(true);
    try {
      const { error } = await signUp(email, password, displayName || undefined);
      if (error) {
        if (error.message.includes('already registered')) {
          toast({ title: 'This address already has an account. Please sign in.', variant: 'destructive' });
        } else {
          toast({ title: error.message, variant: 'destructive' });
        }
      } else {
        setClaimSent(true);
        toast({ title: 'Account created', description: 'Check your email to confirm, then sign in.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'forgot-password') {
      await handleForgotPassword();
      return;
    }

    if (mode === 'reset-password') {
      await handleResetPassword();
      return;
    }

    if (!validateForm()) return;
    
    setLoading(true);

    try {
      if (mode === 'login') {
        const { error } = await signIn(email, password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast({ title: 'Invalid email or password', variant: 'destructive' });
          } else if (error.message.includes('Email not confirmed')) {
            toast({ title: 'Please verify your email before signing in', variant: 'destructive' });
          } else {
            toast({ title: error.message, variant: 'destructive' });
          }
        } else {
          toast({ title: 'Welcome back!' });
          navigate('/admin');
        }
      } else {
        const { error } = await signUp(email, password, displayName, userType);
        if (error) {
          if (error.message.includes('already registered')) {
            toast({ title: 'This email is already registered. Please sign in.', variant: 'destructive' });
          } else {
            toast({ title: error.message, variant: 'destructive' });
          }
        } else {
          toast({ 
            title: 'Account created!',
            description: 'Please check your email to verify your account.',
          });
        }
      }
    } catch (error) {
      toast({ title: 'An unexpected error occurred', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (mode === 'claim') {
      return (
        <>
          <h1 className="text-2xl font-display font-bold text-center text-foreground mb-2">
            Claim your membership
          </h1>
          <p className="text-center text-muted-foreground text-sm italic mb-6">
            {claimSent
              ? 'Your account awaits confirmation.'
              : claimVerified
                ? 'Approved. Set a password to enter.'
                : 'Enter the address you applied with.'}
          </p>

          {claimSent ? (
            <div className="text-center space-y-4">
              <div className="h-16 w-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <p className="text-muted-foreground text-sm">
                We've sent a confirmation link to <strong>{email}</strong>. Once confirmed, sign in.
              </p>
              <Button variant="ghost" onClick={() => { setMode('login'); setClaimSent(false); setClaimVerified(false); }}>
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to sign in
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); claimVerified ? handleClaimCreate() : handleClaimCheck(); }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="claim-email">Email</Label>
                <Input
                  id="claim-email"
                  type="email"
                  value={email}
                  disabled={claimVerified}
                  onChange={(e) => { setEmail(e.target.value); setErrors({ ...errors, email: undefined }); }}
                  placeholder="you@example.com"
                  className={`bg-secondary border-border ${errors.email ? 'border-destructive' : ''}`}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>

              {claimVerified && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="claim-name">Display name</Label>
                    <Input
                      id="claim-name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="How the House addresses you"
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="claim-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="claim-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setErrors({ ...errors, password: undefined }); }}
                        placeholder="••••••••"
                        className={`bg-secondary border-border pr-10 ${errors.password ? 'border-destructive' : ''}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="claim-confirm">Confirm password</Label>
                    <Input
                      id="claim-confirm"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); setErrors({ ...errors, confirmPassword: undefined }); }}
                      placeholder="••••••••"
                      className={`bg-secondary border-border ${errors.confirmPassword ? 'border-destructive' : ''}`}
                    />
                    {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
                  </div>
                </>
              )}

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-opacity" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : claimVerified ? 'Create Account' : 'Verify Application'}
              </Button>
            </form>
          )}

          {!claimSent && (
            <button
              onClick={() => { setMode('login'); setClaimVerified(false); }}
              className="mt-4 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mx-auto"
            >
              <ArrowLeft className="h-4 w-4" /> Back to sign in
            </button>
          )}
        </>
      );
    }


    if (mode === 'forgot-password') {
      if (resetEmailSent) {
        return (
          <div className="text-center space-y-4">
            <div className="h-16 w-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-display font-semibold text-foreground">Check your email</h2>
            <p className="text-muted-foreground text-sm">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <Button
              variant="ghost"
              onClick={() => {
                setMode('login');
                setResetEmailSent(false);
              }}
              className="mt-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to sign in
            </Button>
          </div>
        );
      }

      return (
        <>
          <h1 className="text-2xl font-display font-bold text-center text-foreground mb-2">
            Reset Password
          </h1>
          <p className="text-center text-muted-foreground text-sm mb-6">
            Enter your email and we'll send you a reset link
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors({ ...errors, email: undefined });
                }}
                placeholder="you@example.com"
                className={`bg-secondary border-border ${errors.email ? 'border-destructive' : ''}`}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-opacity"
              disabled={loading}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send Reset Link'}
            </Button>
          </form>

          <button
            onClick={() => setMode('login')}
            className="mt-4 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mx-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to sign in
          </button>
        </>
      );
    }

    if (mode === 'reset-password') {
      return (
        <>
          <h1 className="text-2xl font-display font-bold text-center text-foreground mb-6">
            Set New Password
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: undefined });
                  }}
                  placeholder="••••••••"
                  className={`bg-secondary border-border pr-10 ${errors.password ? 'border-destructive' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrors({ ...errors, confirmPassword: undefined });
                }}
                placeholder="••••••••"
                className={`bg-secondary border-border ${errors.confirmPassword ? 'border-destructive' : ''}`}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">{errors.confirmPassword}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-opacity"
              disabled={loading}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Update Password'}
            </Button>
          </form>
        </>
      );
    }

    return (
      <>
        <h1 className="text-2xl font-display font-bold text-center text-foreground mb-2">
          Member Sign-in
        </h1>
        <p className="text-center text-muted-foreground text-sm italic mb-6">
          The House welcomes its members.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Signup form removed — membership is by application only. */}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: undefined });
              }}
              placeholder="you@example.com"
              className={`bg-secondary border-border ${errors.email ? 'border-destructive' : ''}`}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({ ...errors, password: undefined });
                }}
                placeholder="••••••••"
                className={`bg-secondary border-border pr-10 ${errors.password ? 'border-destructive' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password}</p>
            )}
          </div>

          {mode === 'login' && (
            <button
              type="button"
              onClick={() => setMode('forgot-password')}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Forgot password?
            </button>
          )}

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-opacity"
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : mode === 'login' ? (
              'Sign In'
            ) : (
              'Create Account'
            )}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
        >
          {googleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
          )}
          Continue with Google
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleAppleSignIn}
          disabled={appleLoading}
        >
          {appleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
          )}
          Continue with Apple
        </Button>

        <div className="mt-6 text-center space-y-1">
          <p className="text-xs text-muted-foreground italic">
            Application approved?
          </p>
          <button
            onClick={() => { setMode('claim'); setErrors({}); setClaimVerified(false); }}
            className="text-sm tracking-[0.2em] uppercase text-foreground hover:text-[#9C7E4E] transition-colors"
          >
            Claim your membership →
          </button>
          <p className="text-xs text-muted-foreground italic pt-3">
            Not yet a member?
          </p>
          <button
            onClick={() => navigate('/apply')}
            className="text-sm tracking-[0.2em] uppercase text-foreground hover:text-[#9C7E4E] transition-colors"
          >
            Apply for Membership →
          </button>
        </div>
      </>
    );
  };

  return (
    <>
      <Seo title="Sign in | Élanor Caelure" description="Sign in or create your Élanor Caelure account with email or Google." path="/auth" />
    <div className="min-h-screen flex items-center justify-center p-4 void-pattern">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <VoidLogo />
        </div>

        <div className="glass-card p-8">
          {renderContent()}
        </div>
      </div>
    </div>
    </>
  );
};

export default Auth;
