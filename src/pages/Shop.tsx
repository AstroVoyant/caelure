import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import VideoBackground from '@/components/VideoBackground';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import MiniMusicPlayer from '@/components/MiniMusicPlayer';
import BuyerInfoForm from '@/components/shop/BuyerInfoForm';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, ShoppingBag, Package, FileText, ArrowLeft, ExternalLink, CreditCard, Smartphone, Globe, Building2, Link as LinkIcon } from 'lucide-react';
import type { Profile } from '@/types/database';

interface PaymentLink {
  id: string;
  payment_type: string;
  payment_label: string;
  payment_url: string;
}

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
  payment_links?: PaymentLink[];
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
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPaymentLink, setSelectedPaymentLink] = useState<any>(null);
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

      // Fetch active products with payment links
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select(`
          *,
          payment_links:product_payment_links(id, payment_type, payment_label, payment_url)
        `)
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
        muted={!profile.use_video_audio}
      />

      {/* Music Player for Shop */}
      {profile.music_url && (
        <MiniMusicPlayer audioUrl={profile.music_url} trackName="Now Playing" />
      )}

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

                    {/* Buy/Payment Button */}
                    {product.payment_links && product.payment_links.length > 0 ? (
                      <Button 
                        className="w-full mt-4 gap-2"
                        onClick={() => setSelectedProduct(product)}
                      >
                        <ShoppingBag className="h-4 w-4" />
                        Buy Now
                      </Button>
                    ) : (
                      <Button className="w-full mt-4 gap-2" variant="secondary" disabled>
                        <ShoppingBag className="h-4 w-4" />
                        Coming Soon
                      </Button>
                    )}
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

      {/* Payment Options Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Choose Payment Method
            </DialogTitle>
          </DialogHeader>

          {selectedProduct && (
            <div className="space-y-4">
              {/* Product Summary */}
              <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                {selectedProduct.image_url ? (
                  <img 
                    src={selectedProduct.image_url} 
                    alt={selectedProduct.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                    <Package className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-foreground">{selectedProduct.name}</p>
                  <p className="text-xl font-bold text-primary">
                    {formatPrice(selectedProduct.price, selectedProduct.currency)}
                  </p>
                </div>
              </div>

              {/* Payment Links */}
              <div className="space-y-3">
                {selectedProduct.payment_links?.map((link) => {
                  const getIcon = (type: string) => {
                    switch (type) {
                      case 'upi': return Smartphone;
                      case 'razorpay': return CreditCard;
                      case 'paypal': return Globe;
                      case 'bank_transfer': return Building2;
                      default: return LinkIcon;
                    }
                  };
                  const Icon = getIcon(link.payment_type);
                  
                  return (
                    <a 
                      key={link.id}
                      href={link.payment_url.startsWith('http') || link.payment_url.startsWith('upi://') 
                        ? link.payment_url 
                        : `https://${link.payment_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={async (e) => {
                        // Create order record to trigger notification
                        try {
                          await supabase.from('orders').insert({
                            product_id: selectedProduct!.id,
                            seller_profile_id: selectedProduct!.profile_id,
                            amount: selectedProduct!.price,
                            currency: selectedProduct!.currency,
                            buyer_email: 'via-payment-link',
                            buyer_name: null,
                            status: 'pending',
                            payment_intent_id: link.id,
                          });
                        } catch (err) {
                          console.error('Error creating order:', err);
                        }

                        // For UPI links, let them handle natively
                        if (link.payment_url.startsWith('upi://')) {
                          return;
                        }
                        // For other links, ensure proper redirect
                        e.preventDefault();
                        const url = link.payment_url.startsWith('http') 
                          ? link.payment_url 
                          : `https://${link.payment_url}`;
                        window.open(url, '_blank', 'noopener,noreferrer');
                      }}
                      className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 border border-border/50 hover:bg-primary/10 hover:border-primary/50 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{link.payment_label}</p>
                        <p className="text-xs text-muted-foreground capitalize">{link.payment_type.replace('_', ' ')}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </a>
                  );
                })}
              </div>

              <p className="text-xs text-muted-foreground text-center">
                You'll be redirected to the seller's payment page
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Shop;
