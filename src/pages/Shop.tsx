import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import VideoBackground from '@/components/VideoBackground';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, ShoppingBag, Package, FileText, ArrowLeft, ExternalLink } from 'lucide-react';
import type { Profile } from '@/types/database';

interface Product {
  id: string;
  profile_id: string;
  name: string;
  description: string | null;
  price: number;
  currency: string;
  product_type: 'digital' | 'physical';
  image_url: string | null;
  is_active: boolean;
  is_featured: boolean;
  stock_quantity: number | null;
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
    // Indian number formatting
    return symbol + price.toLocaleString('en-IN');
  }
  
  return symbol + price.toFixed(2);
};

const Shop = () => {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (username) {
      fetchShopData();
    }
  }, [username]);

  const fetchShopData = async () => {
    try {
      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .maybeSingle();

      if (profileError) throw profileError;
      
      if (!profileData) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setProfile(profileData as Profile);

      // Fetch active products
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('*')
        .eq('profile_id', profileData.id)
        .eq('is_active', true)
        .order('is_featured', { ascending: false })
        .order('display_order', { ascending: true });

      if (productsError) throw productsError;
      setProducts(productsData as Product[]);
    } catch (error) {
      console.error('Error fetching shop data:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (notFound || !profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center void-pattern p-4">
        <VoidLogo />
        <h1 className="text-2xl font-display font-bold text-foreground mt-8 mb-4">
          Shop Not Found
        </h1>
        <p className="text-muted-foreground mb-8 text-center">
          This user doesn't have a shop or their profile doesn't exist.
        </p>
        <Link to="/">
          <Button className="bg-gradient-glow hover:opacity-90">
            Go to Homepage
          </Button>
        </Link>
      </div>
    );
  }

  const theme = profile.theme || 'void';
  const themeClass = `theme-${theme}`;

  return (
    <div className={`relative min-h-screen flex flex-col ${themeClass}`}>
      <VideoBackground 
        videoUrl={profile.video_background_url || undefined}
        imageUrl={profile.image_background_url || undefined}
        muted={true}
      />

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        <div className="w-full max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link to={`/${username}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Profile
            </Link>
            <VoidLogo />
          </div>

          {/* Shop Header */}
          <div className="glass-card p-6 mb-8 text-center animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-display font-bold text-foreground mb-2">
              {profile.display_name}'s Shop
            </h1>
            <p className="text-muted-foreground">
              {products.length} {products.length === 1 ? 'product' : 'products'} available
            </p>
          </div>

          {/* Products Grid */}
          {products.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-xl font-medium text-foreground mb-2">No products yet</p>
              <p className="text-muted-foreground">
                This shop doesn't have any products listed yet.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="glass-card overflow-hidden animate-fade-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Product Image */}
                  {product.image_url ? (
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={product.image_url} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="aspect-square bg-secondary flex items-center justify-center">
                      {product.product_type === 'digital' ? (
                        <FileText className="h-16 w-16 text-muted-foreground" />
                      ) : (
                        <Package className="h-16 w-16 text-muted-foreground" />
                      )}
                    </div>
                  )}

                  {/* Product Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-foreground line-clamp-2">
                        {product.name}
                      </h3>
                      {product.is_featured && (
                        <Badge variant="secondary" className="shrink-0">Featured</Badge>
                      )}
                    </div>

                    {product.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {product.description}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xl font-bold text-primary">
                          {formatPrice(product.price, product.currency)}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          {product.product_type === 'digital' ? (
                            <>
                              <FileText className="h-3 w-3" />
                              Digital Product
                            </>
                          ) : (
                            <>
                              <Package className="h-3 w-3" />
                              {product.stock_quantity !== null 
                                ? `${product.stock_quantity} in stock` 
                                : 'Physical Product'}
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button className="w-full mt-4 gap-2">
                      <ShoppingBag className="h-4 w-4" />
                      Buy Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Back to Profile Link */}
          <div className="mt-12 text-center">
            <Link to={`/${username}`}>
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground gap-2">
                <ExternalLink className="h-4 w-4" />
                View {profile.display_name}'s Profile
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Shop;
