import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { Loader2, ShoppingBag } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface BuyerInfoFormProps {
  product: {
    id: string;
    name: string;
    price: number;
    currency: string;
    profile_id: string;
  };
  paymentLink: {
    id: string;
    payment_url: string;
    payment_type: string;
    payment_label: string;
  };
  onCancel: () => void;
}

const BuyerInfoForm = ({ product, paymentLink, onCancel }: BuyerInfoFormProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim()) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({ title: 'Please enter a valid email', variant: 'destructive' });
      return;
    }

    setSubmitting(true);

    try {
      // Create order with real buyer details
      await supabase.from('orders').insert({
        product_id: product.id,
        seller_profile_id: product.profile_id,
        amount: product.price,
        currency: product.currency,
        buyer_email: email.trim(),
        buyer_name: name.trim(),
        status: 'pending',
        payment_intent_id: paymentLink.id,
      });

      // Redirect to payment
      const url = paymentLink.payment_url.startsWith('http') || paymentLink.payment_url.startsWith('upi://')
        ? paymentLink.payment_url
        : `https://${paymentLink.payment_url}`;
      
      if (paymentLink.payment_url.startsWith('upi://')) {
        window.location.href = url;
      } else {
        window.open(url, '_blank', 'noopener,noreferrer');
      }

      toast({ title: 'Order placed! Redirecting to payment...' });
      onCancel();
    } catch (err) {
      console.error('Error creating order:', err);
      toast({ title: 'Something went wrong', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-4 bg-secondary/50 rounded-lg text-center">
        <p className="text-sm text-muted-foreground">Purchasing</p>
        <p className="font-semibold text-foreground">{product.name}</p>
        <p className="text-xs text-muted-foreground mt-1">via {paymentLink.payment_label}</p>
      </div>

      <div className="space-y-3">
        <div>
          <Label htmlFor="buyer-name" className="text-sm">Your Name</Label>
          <Input
            id="buyer-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            maxLength={100}
            required
          />
        </div>
        <div>
          <Label htmlFor="buyer-email" className="text-sm">Your Email</Label>
          <Input
            id="buyer-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            maxLength={255}
            required
          />
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Your details will be shared with the seller to fulfill your order.
      </p>

      <div className="flex gap-2">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1 gap-2" disabled={submitting}>
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingBag className="h-4 w-4" />}
          Proceed to Pay
        </Button>
      </div>
    </form>
  );
};

export default BuyerInfoForm;
