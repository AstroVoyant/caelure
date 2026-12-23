import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { Plus, Trash2, Copy, Tag, Loader2, Percent, DollarSign } from 'lucide-react';

interface DiscountCode {
  id: string;
  code: string;
  discount_type: string;
  discount_value: number;
  currency: string;
  applicable_tiers: string[];
  max_uses: number | null;
  used_count: number;
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
}

const DiscountCodesManager = () => {
  const { user } = useAuth();
  const [codes, setCodes] = useState<DiscountCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [creating, setCreating] = useState(false);

  // Form state
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [maxUses, setMaxUses] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [applicableTiers, setApplicableTiers] = useState<string[]>(['premium', 'premium_plus']);

  useEffect(() => {
    fetchCodes();
  }, []);

  const fetchCodes = async () => {
    try {
      const { data, error } = await supabase
        .from('discount_codes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCodes((data || []) as DiscountCode[]);
    } catch (error) {
      console.error('Error fetching discount codes:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'VOID';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCode(result);
  };

  const handleCreate = async () => {
    if (!code.trim() || !discountValue) {
      toast({ title: 'Please fill in required fields', variant: 'destructive' });
      return;
    }

    const numValue = parseFloat(discountValue);
    if (discountType === 'percentage' && (numValue <= 0 || numValue > 100)) {
      toast({ title: 'Percentage must be between 1 and 100', variant: 'destructive' });
      return;
    }
    if (discountType === 'fixed' && numValue <= 0) {
      toast({ title: 'Amount must be greater than 0', variant: 'destructive' });
      return;
    }

    setCreating(true);
    try {
      const { error } = await supabase
        .from('discount_codes')
        .insert({
          code: code.trim().toUpperCase(),
          discount_type: discountType,
          discount_value: parseFloat(discountValue),
          currency,
          applicable_tiers: applicableTiers,
          max_uses: maxUses ? parseInt(maxUses) : null,
          expires_at: expiresAt || null,
          ...(user?.id ? { created_by: user.id } : {}),
        });

      if (error) throw error;

      toast({ title: 'Discount code created!' });
      setShowCreateDialog(false);
      resetForm();
      fetchCodes();
    } catch (error: any) {
      console.error('Error creating discount code:', error);
      toast({ title: error.message || 'Failed to create code', variant: 'destructive' });
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (codeId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('discount_codes')
        .update({ is_active: !isActive })
        .eq('id', codeId);

      if (error) throw error;
      fetchCodes();
    } catch (error) {
      console.error('Error toggling code:', error);
    }
  };

  const deleteCode = async (codeId: string) => {
    if (!confirm('Delete this discount code?')) return;
    try {
      const { error } = await supabase
        .from('discount_codes')
        .delete()
        .eq('id', codeId);

      if (error) throw error;
      toast({ title: 'Code deleted' });
      fetchCodes();
    } catch (error) {
      console.error('Error deleting code:', error);
    }
  };

  const copyCode = (codeStr: string) => {
    navigator.clipboard.writeText(codeStr);
    toast({ title: 'Code copied to clipboard!' });
  };

  const resetForm = () => {
    setCode('');
    setDiscountType('percentage');
    setDiscountValue('');
    setCurrency('INR');
    setMaxUses('');
    setExpiresAt('');
    setApplicableTiers(['premium', 'premium_plus']);
  };

  const toggleTier = (tier: string) => {
    setApplicableTiers(prev => 
      prev.includes(tier) ? prev.filter(t => t !== tier) : [...prev, tier]
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Tag className="h-5 w-5 text-primary" />
            Discount Codes
          </h3>
          <p className="text-sm text-muted-foreground">Create discount codes for upgrades</p>
        </div>
        <Button onClick={() => { resetForm(); setShowCreateDialog(true); }} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Code
        </Button>
      </div>

      {codes.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            <Tag className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No discount codes yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {codes.map((dc) => (
            <Card key={dc.id} className={!dc.is_active ? 'opacity-60' : ''}>
              <CardContent className="py-3 sm:py-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => copyCode(dc.code)}
                      className="font-mono text-sm sm:text-lg font-bold text-foreground bg-secondary px-2 sm:px-3 py-1 rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      {dc.code}
                      <Copy className="h-3 w-3 inline ml-1 sm:ml-2 text-muted-foreground" />
                    </button>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {dc.discount_type === 'percentage' ? (
                        <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                          <Percent className="h-3 w-3 mr-1" />
                          {dc.discount_value}% off
                        </Badge>
                      ) : (
                        <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {dc.currency === 'INR' ? '₹' : dc.currency}{dc.discount_value} off
                        </Badge>
                      )}
                      {dc.applicable_tiers.map(tier => (
                        <Badge key={tier} variant="outline" className="text-[10px] sm:text-xs capitalize">
                          {tier.replace('_', ' ')}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      {dc.used_count}{dc.max_uses ? `/${dc.max_uses}` : ''} used
                    </span>
                    {dc.expires_at && (
                      <span className="text-[10px] sm:text-xs text-muted-foreground hidden sm:inline">
                        Expires: {new Date(dc.expires_at).toLocaleDateString()}
                      </span>
                    )}
                    <Switch
                      checked={dc.is_active}
                      onCheckedChange={() => toggleActive(dc.id, dc.is_active)}
                    />
                    <Button variant="ghost" size="sm" onClick={() => deleteCode(dc.id)} className="text-destructive h-8 w-8 p-0">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-primary" />
              Create Discount Code
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Code</Label>
              <div className="flex gap-2">
                <Input
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="VOID20OFF"
                  className="font-mono"
                />
                <Button variant="outline" onClick={generateCode} type="button">
                  Generate
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Discount Type</Label>
                <Select value={discountType} onValueChange={(v) => setDiscountType(v as 'percentage' | 'fixed')}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="fixed">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{discountType === 'percentage' ? 'Percentage' : 'Amount'}</Label>
                <Input
                  type="number"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  placeholder={discountType === 'percentage' ? '20' : '200'}
                />
              </div>
            </div>

            {discountType === 'fixed' && (
              <div className="space-y-2">
                <Label>Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR (₹)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label>Applicable Tiers</Label>
              <div className="flex gap-2">
                {['premium', 'premium_plus'].map(tier => (
                  <button
                    key={tier}
                    onClick={() => toggleTier(tier)}
                    className={`px-3 py-1.5 rounded-lg border text-sm capitalize transition-colors ${
                      applicableTiers.includes(tier)
                        ? 'border-primary bg-primary/20 text-foreground'
                        : 'border-border text-muted-foreground'
                    }`}
                  >
                    {tier.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Max Uses (optional)</Label>
                <Input
                  type="number"
                  value={maxUses}
                  onChange={(e) => setMaxUses(e.target.value)}
                  placeholder="Unlimited"
                />
              </div>

              <div className="space-y-2">
                <Label>Expires (optional)</Label>
                <Input
                  type="date"
                  value={expiresAt}
                  onChange={(e) => setExpiresAt(e.target.value)}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={creating}>
              {creating && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Create Code
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DiscountCodesManager;
