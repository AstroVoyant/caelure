import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Plus, 
  Trash2, 
  Loader2, 
  CreditCard,
  GripVertical,
  Link as LinkIcon,
  Smartphone,
  Building2,
  Globe
} from 'lucide-react';

interface PaymentLink {
  id: string;
  product_id: string;
  payment_type: string;
  payment_label: string;
  payment_url: string;
  display_order: number;
  is_active: boolean;
}

interface PaymentLinksManagerProps {
  productId: string;
}

const paymentTypes = [
  { value: 'upi', label: 'UPI', icon: Smartphone },
  { value: 'razorpay', label: 'Razorpay', icon: CreditCard },
  { value: 'paypal', label: 'PayPal', icon: Globe },
  { value: 'bank_transfer', label: 'Bank Transfer', icon: Building2 },
  { value: 'custom', label: 'Custom Link', icon: LinkIcon },
];

const PaymentLinksManager = ({ productId }: PaymentLinksManagerProps) => {
  const [links, setLinks] = useState<PaymentLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // New link form
  const [showForm, setShowForm] = useState(false);
  const [paymentType, setPaymentType] = useState('upi');
  const [paymentLabel, setPaymentLabel] = useState('');
  const [paymentUrl, setPaymentUrl] = useState('');

  useEffect(() => {
    fetchPaymentLinks();
  }, [productId]);

  const fetchPaymentLinks = async () => {
    try {
      const { data, error } = await supabase
        .from('product_payment_links')
        .select('*')
        .eq('product_id', productId)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setLinks(data as PaymentLink[]);
    } catch (error) {
      console.error('Error fetching payment links:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddLink = async () => {
    if (!paymentLabel.trim() || !paymentUrl.trim()) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase
        .from('product_payment_links')
        .insert({
          product_id: productId,
          payment_type: paymentType,
          payment_label: paymentLabel.trim(),
          payment_url: paymentUrl.trim(),
          display_order: links.length,
        });

      if (error) throw error;
      
      toast({ title: 'Payment link added!' });
      setPaymentType('upi');
      setPaymentLabel('');
      setPaymentUrl('');
      setShowForm(false);
      fetchPaymentLinks();
    } catch (error) {
      console.error('Error adding payment link:', error);
      toast({ title: 'Failed to add payment link', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLink = async (linkId: string) => {
    try {
      const { error } = await supabase
        .from('product_payment_links')
        .delete()
        .eq('id', linkId);

      if (error) throw error;
      
      toast({ title: 'Payment link removed' });
      fetchPaymentLinks();
    } catch (error) {
      console.error('Error deleting payment link:', error);
      toast({ title: 'Failed to remove payment link', variant: 'destructive' });
    }
  };

  const getPaymentIcon = (type: string) => {
    const found = paymentTypes.find(p => p.value === type);
    return found ? found.icon : LinkIcon;
  };

  if (loading) {
    return (
      <div className="flex justify-center py-4">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">Payment Links</Label>
        {!showForm && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowForm(true)}
            className="gap-1"
          >
            <Plus className="h-3 w-3" />
            Add Payment
          </Button>
        )}
      </div>

      {/* Existing Links */}
      {links.length > 0 && (
        <div className="space-y-2">
          {links.map((link) => {
            const Icon = getPaymentIcon(link.payment_type);
            return (
              <div
                key={link.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border/50"
              >
                <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                <Icon className="h-4 w-4 text-primary" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {link.payment_label}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {link.payment_url}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteLink(link.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            );
          })}
        </div>
      )}

      {links.length === 0 && !showForm && (
        <p className="text-sm text-muted-foreground text-center py-4">
          No payment links added yet
        </p>
      )}

      {/* Add Link Form */}
      {showForm && (
        <div className="bg-secondary/30 rounded-lg p-4 space-y-4 border border-border/50">
          <div className="space-y-2">
            <Label>Payment Type</Label>
            <Select value={paymentType} onValueChange={setPaymentType}>
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {paymentTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Button Label</Label>
            <Input
              value={paymentLabel}
              onChange={(e) => setPaymentLabel(e.target.value)}
              placeholder="e.g., Pay with UPI"
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <Label>Payment URL</Label>
            <Input
              value={paymentUrl}
              onChange={(e) => setPaymentUrl(e.target.value)}
              placeholder="e.g., upi://pay?pa=yourname@upi"
              className="bg-background"
            />
            <p className="text-xs text-muted-foreground">
              {paymentType === 'upi' && 'Enter your UPI ID or payment link'}
              {paymentType === 'razorpay' && 'Paste your Razorpay payment link'}
              {paymentType === 'paypal' && 'Paste your PayPal.me link'}
              {paymentType === 'bank_transfer' && 'Link to your bank details page'}
              {paymentType === 'custom' && 'Any custom payment link'}
            </p>
          </div>

          <div className="flex gap-2">
            <Button 
              onClick={handleAddLink} 
              disabled={saving}
              size="sm"
              className="gap-1"
            >
              {saving && <Loader2 className="h-3 w-3 animate-spin" />}
              Add Link
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                setShowForm(false);
                setPaymentLabel('');
                setPaymentUrl('');
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentLinksManager;
