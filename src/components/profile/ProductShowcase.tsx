import { useState, useEffect } from 'react';
import { Link } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingBag, Package, FileText, ArrowRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  currency: string;
  product_type: 'digital' | 'physical';
  image_url: string | null;
  is_featured: boolean;
  stock_quantity: number | null;
}

interface ProductShowcaseProps {
  profileId: string;
  username: string;
  maxItems?: number;
}

const formatPrice = (price: number, currency: string): string => {
  const currencySymbols: Record<string, string> = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };
  
  const symbol = currencySymbols[currency] || currency + ' ';
  
  if (currency === 'INR') {
    return symbol + price.toLocaleString('en-IN');
  }
  
  return symbol + price.toFixed(2);
};

const ProductShowcase = ({ profileId, username, maxItems = 3 }: ProductShowcaseProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('id, name, description, price, currency, product_type, image_url, is_featured, stock_quantity')
          .eq('profile_id', profileId)
          .eq('is_active', true)
          .order('is_featured', { ascending: false })
          .order('display_order', { ascending: true })
          .limit(maxItems);

        if (error) throw error;
        setProducts(data as Product[]);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [profileId, maxItems]);

  if (loading) {
    return (
      <div className="space-y-3 mt-6">
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-24 w-full rounded-lg" />
      </div>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-foreground">Shop</h3>
        </div>
        <Link to={`/${username}/shop`}>
          <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-foreground">
            View All
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="grid gap-3">
        {products.map((product) => (
          <Link key={product.id} to={`/${username}/shop`}>
            <div className="glass-card p-4 flex items-center gap-4 hover:bg-primary/10 transition-colors cursor-pointer tilt-element">
              {/* Product Image */}
              {product.image_url ? (
                <img 
                  src={product.image_url} 
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-lg shrink-0"
                />
              ) : (
                <div className="w-16 h-16 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                  {product.product_type === 'digital' ? (
                    <FileText className="h-6 w-6 text-muted-foreground" />
                  ) : (
                    <Package className="h-6 w-6 text-muted-foreground" />
                  )}
                </div>
              )}

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground truncate">{product.name}</p>
                  {product.is_featured && (
                    <Badge variant="secondary" className="shrink-0 text-xs">Featured</Badge>
                  )}
                </div>
                <p className="text-primary font-semibold">
                  {formatPrice(product.price, product.currency)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {product.product_type === 'digital' ? 'Digital' : 'Physical'}
                  {product.stock_quantity !== null && ` • ${product.stock_quantity} in stock`}
                </p>
              </div>

              {/* Arrow */}
              <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
            </div>
          </Link>
        ))}
      </div>

      {/* View Shop CTA */}
      <Link to={`/${username}/shop`}>
        <div className="glass-card p-4 flex items-center justify-center gap-3 hover:bg-primary/10 transition-colors cursor-pointer mt-3 tilt-element">
          <ShoppingBag className="h-5 w-5 text-primary" />
          <span className="font-medium text-foreground">Visit Full Shop</span>
        </div>
      </Link>
    </div>
  );
};

export default ProductShowcase;
