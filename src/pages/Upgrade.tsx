import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Seo from '@/components/Seo';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Check, X, Crown, Gem, Sparkles, ArrowLeft, Loader2, Tag, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';

const tiers = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    priceINR: '₹0',
    period: 'forever',
    description: 'Get started with Élanor Caelure',
    icon: Sparkles,
    color: 'hsl(var(--muted-foreground))',
    features: [
      { name: 'Élanor Caelure branding visible', included: true },
      { name: 'Basic themes & gradients', included: true },
      { name: 'Basic fonts', included: true },
      { name: 'Default page title', included: true },
      { name: 'Max 5 links', included: true },
      { name: 'Basic analytics (views, clicks)', included: true },
      { name: 'Music & video background', included: true },
      { name: 'Hide Élanor Caelure branding', included: false },
      { name: 'Premium badge', included: false },
      { name: 'Custom HTML title', included: false },
      { name: 'Advanced analytics', included: false },
      { name: 'Priority support', included: false },
    ],
    cta: 'Current Plan',
    disabled: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$4.99',
    priceINR: '₹1,000',
    period: '/month',
    description: 'For creators who want more',
    icon: Gem,
    color: '#E91E63',
    popular: true,
    features: [
      { name: 'Everything in Free', included: true },
      { name: 'Premium badge ✨', included: true },
      { name: 'Priority support', included: true },
      { name: 'Extra gradients & themes', included: true },
      { name: 'Custom HTML page title', included: true },
      { name: 'Hide "Make Your Own" link', included: true },
      { name: 'Max 20 links', included: true },
      { name: 'Advanced analytics', included: true },
      { name: 'All decorations unlocked', included: true },
      { name: 'Custom fonts', included: true },
      { name: 'Unlimited links', included: false },
      { name: 'Premium Plus badge', included: false },
    ],
    cta: 'Upgrade to Premium',
    disabled: false,
  },
  {
    id: 'premium_plus',
    name: 'Premium Plus',
    price: '$9.99',
    priceINR: '₹1,800',
    period: '/month',
    description: 'For power users & influencers',
    icon: Crown,
    color: '#FFD700',
    features: [
      { name: 'Everything in Premium', included: true },
      { name: 'Premium Plus badge 👑', included: true },
      { name: 'Custom tag (Creator/Pro)', included: true },
      { name: 'Fully changeable layout', included: true },
      { name: 'Unlimited links', included: true },
      { name: 'HTML title animation', included: true },
      { name: 'Exclusive decorations', included: true },
      { name: 'Early access to features', included: true },
      { name: 'Custom CSS support', included: true },
      { name: 'API access', included: true },
      { name: 'White-label option', included: true },
      { name: 'Dedicated support', included: true },
    ],
    cta: 'Upgrade to Premium Plus',
    disabled: false,
  },
];

const tierLabels: Record<string, { label: string; color: string; icon: typeof Crown }> = {
  free: { label: 'Free', color: 'hsl(var(--muted-foreground))', icon: Sparkles },
  premium: { label: 'Premium', color: '#E91E63', icon: Gem },
  premium_plus: { label: 'Premium Plus', color: '#FFD700', icon: Crown },
  owner: { label: 'Owner', color: '#8B5CF6', icon: Shield },
};

const Upgrade = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [upgrading, setUpgrading] = useState<string | null>(null);
  const [currentTier, setCurrentTier] = useState<string | null>(null);
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{
    code: string;
    type: string;
    value: number;
    currency: string;
  } | null>(null);
  const [applyingCode, setApplyingCode] = useState(false);

  // Payment submission dialog
  const [payDialogOpen, setPayDialogOpen] = useState(false);
  const [payTier, setPayTier] = useState<'premium' | 'premium_plus' | null>(null);
  const [payMethod, setPayMethod] = useState<string>('upi');
  const [payReference, setPayReference] = useState('');
  const [payNotes, setPayNotes] = useState('');
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [hasPendingRequest, setHasPendingRequest] = useState(false);

  useEffect(() => {
    if (user) {
      supabase
        .from('profiles')
        .select('tier')
        .eq('user_id', user.id)
        .maybeSingle()
        .then(({ data }) => {
          if (data) setCurrentTier(data.tier);
        });
      supabase
        .from('tier_upgrade_requests')
        .select('id')
        .eq('user_id', user.id)
        .eq('status', 'pending')
        .limit(1)
        .then(({ data }) => {
          if (data && data.length > 0) setHasPendingRequest(true);
        });
    }
  }, [user]);

  const submitPaymentRequest = async () => {
    if (!user || !payTier) return;
    if (!payReference.trim()) {
      toast({ title: 'Payment reference required', description: 'Please enter your UPI/transaction ID.', variant: 'destructive' });
      return;
    }
    setSubmittingPayment(true);
    try {
      const originalINR = payTier === 'premium' ? 1000 : 1800;
      const discounted = getDiscountedPrice(originalINR);
      const finalAmount = discounted !== null ? discounted : originalINR;
      const { error } = await supabase.from('tier_upgrade_requests').insert({
        user_id: user.id,
        requested_tier: payTier,
        payment_method: payMethod,
        payment_reference: payReference.trim(),
        amount: finalAmount,
        currency: 'INR',
        notes: payNotes.trim() || null,
        status: 'pending',
      });
      if (error) throw error;
      toast({
        title: 'Payment submitted for review',
        description: 'Our team will verify your payment within 24 hours and activate your membership.',
      });
      setPayDialogOpen(false);
      setPayReference('');
      setPayNotes('');
      setHasPendingRequest(true);
    } catch (err: any) {
      toast({ title: 'Submission failed', description: err.message, variant: 'destructive' });
    } finally {
      setSubmittingPayment(false);
    }
  };

  const applyDiscountCode = async () => {
    if (!discountCode.trim()) return;
    setApplyingCode(true);
    try {
      const { data, error } = await supabase
        .from('discount_codes')
        .select('*')
        .eq('code', discountCode.trim().toUpperCase())
        .eq('is_active', true)
        .single();

      if (error || !data) {
        toast({ title: 'Invalid discount code', variant: 'destructive' });
        setApplyingCode(false);
        return;
      }

      // Check expiry
      if (data.expires_at && new Date(data.expires_at) < new Date()) {
        toast({ title: 'This code has expired', variant: 'destructive' });
        setApplyingCode(false);
        return;
      }

      // Check max uses
      if (data.max_uses && data.used_count >= data.max_uses) {
        toast({ title: 'This code has reached its usage limit', variant: 'destructive' });
        setApplyingCode(false);
        return;
      }

      setAppliedDiscount({
        code: data.code,
        type: data.discount_type,
        value: data.discount_value,
        currency: data.currency,
      });
      toast({ title: `Discount applied: ${data.discount_type === 'percentage' ? `${data.discount_value}% off` : `₹${data.discount_value} off`}` });
    } catch (err) {
      toast({ title: 'Failed to apply code', variant: 'destructive' });
    } finally {
      setApplyingCode(false);
    }
  };

  const getDiscountedPrice = (originalPrice: number) => {
    if (!appliedDiscount) return null;
    let discounted: number;
    if (appliedDiscount.type === 'percentage') {
      discounted = originalPrice * (1 - appliedDiscount.value / 100);
    } else {
      discounted = originalPrice - appliedDiscount.value;
    }
    return Math.max(0, Math.round(discounted));
  };

  const isFreeUpgrade = (originalPrice: number) => {
    const discounted = getDiscountedPrice(originalPrice);
    return discounted !== null && discounted === 0;
  };

  const handleUpgrade = async (tierId: string) => {
    if (!user) {
      navigate('/auth');
      return;
    }

    const originalINR = tierId === 'premium' ? 1000 : tierId === 'premium_plus' ? 1800 : 0;
    const free = isFreeUpgrade(originalINR) && tierId !== 'free';

    setUpgrading(tierId);

    if (free && appliedDiscount) {
      try {
        // Get user profile
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (profileError || !profile) throw new Error('Profile not found');

        // Update tier
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ tier: tierId as 'premium' | 'premium_plus' })
          .eq('user_id', user.id);

        if (updateError) throw updateError;

        // Record redemption
        const { data: discountData } = await supabase
          .from('discount_codes')
          .select('id')
          .eq('code', appliedDiscount.code)
          .single();

        if (discountData) {
          await supabase.from('discount_redemptions').insert({
            discount_code_id: discountData.id,
            user_id: user.id,
            original_price: originalINR,
            discounted_price: 0,
            tier_upgraded_to: tierId,
          });

          // Increment used_count via direct update
          if (discountData) {
            await supabase
              .from('discount_codes')
              .update({ used_count: (appliedDiscount as any).used_count ? (appliedDiscount as any).used_count + 1 : 1 })
              .eq('id', discountData.id);
          }
        }

        toast({
          title: '🎉 Upgrade Successful!',
          description: `You've been upgraded to ${tierId === 'premium' ? 'Premium' : 'Premium Plus'} for free!`,
        });
        setTimeout(() => navigate('/admin'), 1500);
      } catch (err: any) {
        toast({
          title: 'Upgrade failed',
          description: err.message || 'Something went wrong',
          variant: 'destructive',
        });
      } finally {
        setUpgrading(null);
      }
    } else {
      // Paid upgrade — open payment submission dialog
      setUpgrading(null);
      setPayTier(tierId as 'premium' | 'premium_plus');
      setPayDialogOpen(true);
    }
  };

  if (loading) {
    return (
      <>
        <Seo title="Premium Plans | Élanor Caelure" description="Upgrade to Premium or Premium+ for advanced themes, badges, video, and analytics." path="/upgrade" />
        <div className="min-h-screen flex items-center justify-center void-pattern">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen void-pattern">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <Link to={user ? '/admin' : '/'}>
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <VoidLogo />
          <div className="w-20" /> {/* Spacer for centering */}
        </div>

        {/* Title */}
        <div className="text-center mb-8 sm:mb-12 px-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Upgrade Your Élanor Caelure
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Unlock premium features, customization options, and stand out with exclusive badges.
          </p>
          {currentTier && (
            <div className="mt-4 inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full">
              {(() => {
                const info = tierLabels[currentTier] || tierLabels.free;
                const TierIcon = info.icon;
                return (
                  <>
                    <TierIcon className="h-4 w-4" style={{ color: info.color }} />
                    <span className="text-sm text-muted-foreground">Your current plan:</span>
                    <Badge variant="outline" className="font-semibold" style={{ borderColor: info.color, color: info.color }}>
                      {info.label}
                    </Badge>
                  </>
                );
              })()}
            </div>
          )}
        </div>

        {hasPendingRequest && (
          <div className="max-w-md mx-auto mb-8 rounded-lg border border-amber-400/40 bg-amber-400/5 p-4 text-center">
            <p className="text-sm text-foreground">
              <Loader2 className="inline h-4 w-4 animate-spin mr-2 text-amber-400" />
              Your payment is under review. Membership activates within 24 hours.
            </p>
          </div>
        )}

        {/* Discount Code */}
        <div className="max-w-md mx-auto mb-8">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Have a discount code?</span>
            </div>
            <div className="flex gap-2">
              <Input
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                placeholder="Enter code"
                className="font-mono"
              />
              <Button variant="outline" onClick={applyDiscountCode} disabled={applyingCode}>
                {applyingCode ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Apply'}
              </Button>
            </div>
            {appliedDiscount && (
              <p className="text-sm text-green-400 mt-2">
                ✓ {appliedDiscount.type === 'percentage' ? `${appliedDiscount.value}%` : `₹${appliedDiscount.value}`} discount applied!
              </p>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <Card 
                key={tier.id}
                className={`relative overflow-hidden transition-all duration-300 md:hover:scale-105 ${
                  tier.popular 
                    ? 'border-2 border-primary shadow-lg shadow-primary/20' 
                    : 'border-border/50'
                }`}
              >
                {tier.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                    MOST POPULAR
                  </div>
                )}
                

                
                <CardHeader className="text-center pb-2">
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${tier.color}20` }}
                  >
                    <Icon className="h-8 w-8" style={{ color: tier.color }} />
                  </div>
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-4">
                    {(() => {
                      const originalINR = tier.id === 'premium' ? 1000 : tier.id === 'premium_plus' ? 1800 : 0;
                      const discountedINR = getDiscountedPrice(originalINR);
                      const hasDiscount = discountedINR !== null && tier.id !== 'free';
                      return (
                        <>
                          {hasDiscount ? (
                            <>
                              <span className="text-2xl line-through text-muted-foreground mr-2">{tier.priceINR}</span>
                              <span className="text-4xl font-bold text-green-400">
                                {discountedINR === 0 ? 'FREE' : `₹${discountedINR}`}
                              </span>
                            </>
                          ) : (
                            <span className="text-4xl font-bold text-foreground">{tier.priceINR}</span>
                          )}
                          <span className="text-muted-foreground">{tier.id === 'free' ? '' : tier.period}</span>
                          {tier.price !== '$0' && !hasDiscount && (
                            <div className="text-sm text-muted-foreground mt-1">
                              or {tier.price}{tier.period}
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </CardHeader>

                <CardContent className="pt-4">
                  <ul className="space-y-3">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        {feature.included ? (
                          <Check className="h-4 w-4 text-green-500 shrink-0" />
                        ) : (
                          <X className="h-4 w-4 text-muted-foreground/50 shrink-0" />
                        )}
                        <span className={feature.included ? 'text-foreground' : 'text-muted-foreground/50'}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  {(() => {
                    const originalINR = tier.id === 'premium' ? 1000 : tier.id === 'premium_plus' ? 1800 : 0;
                    const free = isFreeUpgrade(originalINR) && tier.id !== 'free';
                    return (
                      <Button
                        className="w-full"
                        variant={tier.popular ? 'default' : 'outline'}
                        disabled={(tier.disabled && !free) || upgrading === tier.id}
                        onClick={() => handleUpgrade(tier.id)}
                        style={tier.popular ? { background: `linear-gradient(135deg, ${tier.color}, hsl(var(--primary)))` } : {}}
                      >
                        {upgrading === tier.id ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        ) : null}
                        {free ? '🎉 Redeem Free Upgrade' : tier.cta}
                      </Button>
                    );
                  })()}
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-2xl font-display font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <div className="glass-card p-4">
              <h3 className="font-semibold text-foreground mb-2">Can I cancel anytime?</h3>
              <p className="text-muted-foreground text-sm">
                Yes! You can cancel your subscription at any time. Your premium features will remain active until the end of your billing period.
              </p>
            </div>
            <div className="glass-card p-4">
              <h3 className="font-semibold text-foreground mb-2">What payment methods do you accept?</h3>
              <p className="text-muted-foreground text-sm">
                We accept all major credit cards, debit cards, and PayPal through our secure payment partner Stripe.
              </p>
            </div>
            <div className="glass-card p-4">
              <h3 className="font-semibold text-foreground mb-2">Can I upgrade or downgrade later?</h3>
              <p className="text-muted-foreground text-sm">
                Absolutely! You can change your plan at any time. When upgrading, you'll be charged the prorated difference. When downgrading, your new rate applies at the next billing cycle.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Submission Dialog */}
      <Dialog open={payDialogOpen} onOpenChange={setPayDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Submit Payment for {payTier === 'premium' ? 'Premium' : 'Premium Plus'}</DialogTitle>
            <DialogDescription>
              Pay using one of the methods below, then submit your transaction reference for verification (within 24 hours).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Plan</span>
                <span className="font-semibold text-foreground">{payTier === 'premium' ? 'Premium' : 'Premium Plus'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-semibold text-primary">
                  ₹{(() => {
                    const original = payTier === 'premium' ? 1000 : 1800;
                    const d = getDiscountedPrice(original);
                    return d !== null ? d : original;
                  })()}
                </span>
              </div>
              <div className="pt-2 border-t border-border/40 space-y-1 text-xs text-muted-foreground">
                <p><strong className="text-foreground">UPI:</strong> voidlinks@paytm</p>
                <p><strong className="text-foreground">Bank:</strong> Contact support@voidlinks for details</p>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pay-method">Payment method used</Label>
              <Select value={payMethod} onValueChange={setPayMethod}>
                <SelectTrigger id="pay-method"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pay-ref">Transaction / UPI reference ID *</Label>
              <Input
                id="pay-ref"
                value={payReference}
                onChange={(e) => setPayReference(e.target.value)}
                placeholder="e.g. 432198765432"
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pay-notes">Notes (optional)</Label>
              <Textarea
                id="pay-notes"
                value={payNotes}
                onChange={(e) => setPayNotes(e.target.value)}
                placeholder="Any additional info to help verify your payment..."
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPayDialogOpen(false)} disabled={submittingPayment}>
              Cancel
            </Button>
            <Button onClick={submitPaymentRequest} disabled={submittingPayment}>
              {submittingPayment && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Submit for Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Upgrade;
