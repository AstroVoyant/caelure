import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import VoidLogo from '@/components/VoidLogo';
import { useMediaUpload } from '@/hooks/useMediaUpload';
import { 
  ArrowLeft, 
  Store, 
  Palette, 
  Settings, 
  Loader2, 
  Save,
  Eye,
  Upload,
  Image,
  Bell,
  Package
} from 'lucide-react';
import type { Profile } from '@/types/database';

interface OrderNotification {
  id: string;
  order_id: string;
  notification_type: string;
  is_read: boolean;
  created_at: string;
  order?: {
    id: string;
    buyer_email: string;
    buyer_name: string | null;
    amount: number;
    status: string;
    product?: {
      name: string;
    } | undefined;
  } | undefined;
}

const ShopOperate = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { uploadFile, uploading } = useMediaUpload();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notifications, setNotifications] = useState<OrderNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Shop customization state
  const [shopBannerUrl, setShopBannerUrl] = useState('');
  const [shopDescription, setShopDescription] = useState('');
  const [shopAccentColor, setShopAccentColor] = useState('#8B5CF6');
  const [shopLayout, setShopLayout] = useState<'grid' | 'list'>('grid');
  const [showProductCount, setShowProductCount] = useState(true);
  const [showFeaturedFirst, setShowFeaturedFirst] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  // Real-time order notifications
  useEffect(() => {
    if (!profile) return;

    const channel = supabase
      .channel('order-notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'order_notifications',
          filter: `seller_profile_id=eq.${profile.id}`,
        },
        (payload) => {
          // Refetch notifications to get full order details
          fetchNotifications(profile.id);
          toast({ title: '🛒 New order received!', description: 'Check your Orders tab for details.' });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [profile]);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      setProfile(data as Profile);

      // Load shop settings from profile
      if (data) {
        setShopBannerUrl(data.shop_banner_url || '');
        setShopDescription(data.shop_description || '');
        setShopAccentColor(data.shop_accent_color || '#8B5CF6');
        setShopLayout((data.shop_layout as 'grid' | 'list') || 'grid');
        setShowProductCount(data.show_product_count ?? true);
        setShowFeaturedFirst(data.show_featured_first ?? true);
        
        // Fetch notifications
        fetchNotifications(data.id);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchNotifications = async (profileId: string) => {
    try {
      const { data, error } = await supabase
        .from('order_notifications')
        .select(`
          id,
          order_id,
          notification_type,
          is_read,
          created_at
        `)
        .eq('seller_profile_id', profileId)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      
      // Fetch order details separately
      if (data && data.length > 0) {
        const orderIds = data.map(n => n.order_id);
        const { data: ordersData } = await supabase
          .from('orders')
          .select('id, buyer_email, buyer_name, amount, status, product_id')
          .in('id', orderIds);
        
        if (ordersData) {
          const productIds = ordersData.map(o => o.product_id).filter((id): id is string => id !== null);
          const { data: productsData } = await supabase
            .from('products')
            .select('id, name')
            .in('id', productIds);
          
          const notificationsWithOrders = data.map(n => {
            const order = ordersData.find(o => o.id === n.order_id);
            const product = productsData?.find(p => p.id === order?.product_id);
            return {
              ...n,
              order: order ? {
                ...order,
                product: product ? { name: product.name } : undefined
              } : undefined
            };
          });
          
          setNotifications(notificationsWithOrders);
          setUnreadCount(notificationsWithOrders.filter(n => !n.is_read).length);
        }
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const markAsRead = async (notificationId: string) => {
    try {
      await supabase
        .from('order_notifications')
        .update({ is_read: true })
        .eq('id', notificationId);
      
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, is_read: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadFile(file, 'backgrounds');
    if (url) {
      setShopBannerUrl(url);
      toast({ title: 'Banner uploaded!' });
    }
  };

  const handleSave = async () => {
    if (!profile) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          shop_banner_url: shopBannerUrl || null,
          shop_description: shopDescription || null,
          shop_accent_color: shopAccentColor,
          shop_layout: shopLayout,
          show_product_count: showProductCount,
          show_featured_first: showFeaturedFirst,
        })
        .eq('id', profile.id);

      if (error) throw error;
      toast({ title: 'Shop settings saved!' });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({ title: 'Failed to save settings', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen void-pattern">
      <header className="sticky top-0 z-50 glass-card border-b border-border/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/admin')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <VoidLogo />
          </div>
          <h1 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
            <Store className="h-5 w-5" />
            Shop Operations
          </h1>
          <Button 
            onClick={handleSave} 
            disabled={saving}
            className="gap-2"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Changes
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Tabs defaultValue="customize" className="space-y-6">
          <TabsList className="glass-card p-1 w-full justify-start">
            <TabsTrigger value="customize" className="gap-2">
              <Palette className="h-4 w-4" />
              Customize
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2 relative">
              <Bell className="h-4 w-4" />
              Orders
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Customize Tab */}
          <TabsContent value="customize" className="space-y-6">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Palette className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold text-foreground">Shop Appearance</h2>
                  <p className="text-sm text-muted-foreground">Customize how your shop looks</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Banner Upload */}
                <div className="space-y-2">
                  <Label>Shop Banner</Label>
                  {shopBannerUrl && (
                    <div className="relative w-full h-32 rounded-lg overflow-hidden mb-2">
                      <img 
                        src={shopBannerUrl} 
                        alt="Shop banner" 
                        className="w-full h-full object-cover"
                      />
                      <Button
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={() => setShopBannerUrl('')}
                      >
                        Remove
                      </Button>
                    </div>
                  )}
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleBannerUpload}
                      disabled={uploading}
                      className="hidden"
                      id="banner-upload"
                    />
                    <Label htmlFor="banner-upload" className="cursor-pointer flex flex-col items-center gap-2">
                      {uploading ? (
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                      ) : (
                        <Upload className="h-8 w-8 text-muted-foreground" />
                      )}
                      <span className="text-sm text-muted-foreground">
                        {uploading ? 'Uploading...' : 'Click to upload banner'}
                      </span>
                    </Label>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label>Shop Description</Label>
                  <Textarea
                    value={shopDescription}
                    onChange={(e) => setShopDescription(e.target.value)}
                    placeholder="Welcome to my shop! Find amazing products here."
                    className="bg-secondary"
                    rows={3}
                  />
                </div>

                {/* Accent Color */}
                <div className="space-y-2">
                  <Label>Accent Color</Label>
                  <div className="flex gap-3">
                    <Input
                      type="color"
                      value={shopAccentColor}
                      onChange={(e) => setShopAccentColor(e.target.value)}
                      className="w-14 h-10 p-1 bg-secondary"
                    />
                    <Input
                      value={shopAccentColor}
                      onChange={(e) => setShopAccentColor(e.target.value)}
                      placeholder="#8B5CF6"
                      className="bg-secondary flex-1"
                    />
                  </div>
                  <div className="flex gap-2 mt-2">
                    {['#8B5CF6', '#EC4899', '#10B981', '#F59E0B', '#3B82F6', '#EF4444'].map((color) => (
                      <button
                        key={color}
                        onClick={() => setShopAccentColor(color)}
                        className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                          shopAccentColor === color ? 'border-foreground scale-110' : 'border-border'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Layout */}
                <div className="space-y-2">
                  <Label>Product Layout</Label>
                  <div className="flex gap-3">
                    <Button
                      variant={shopLayout === 'grid' ? 'default' : 'outline'}
                      onClick={() => setShopLayout('grid')}
                      className="flex-1"
                    >
                      <Package className="h-4 w-4 mr-2" />
                      Grid View
                    </Button>
                    <Button
                      variant={shopLayout === 'list' ? 'default' : 'outline'}
                      onClick={() => setShopLayout('list')}
                      className="flex-1"
                    >
                      List View
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Button */}
            {profile?.username && (
              <div className="glass-card p-4">
                <Button 
                  variant="outline" 
                  onClick={() => window.open(`/${profile.username}/shop`, '_blank')}
                  className="w-full gap-2"
                >
                  <Eye className="h-4 w-4" />
                  Preview Your Shop
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Settings className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold text-foreground">Shop Settings</h2>
                  <p className="text-sm text-muted-foreground">Configure your shop behavior</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border/50">
                  <div className="space-y-0.5">
                    <Label className="text-base">Show Product Count</Label>
                    <p className="text-sm text-muted-foreground">
                      Display the total number of products on your shop
                    </p>
                  </div>
                  <Switch
                    checked={showProductCount}
                    onCheckedChange={setShowProductCount}
                  />
                </div>

                <div className="flex items-center justify-between py-3 border-b border-border/50">
                  <div className="space-y-0.5">
                    <Label className="text-base">Featured Products First</Label>
                    <p className="text-sm text-muted-foreground">
                      Show featured products at the top of your shop
                    </p>
                  </div>
                  <Switch
                    checked={showFeaturedFirst}
                    onCheckedChange={setShowFeaturedFirst}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bell className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold text-foreground">Order Notifications</h2>
                  <p className="text-sm text-muted-foreground">Recent orders from your shop</p>
                </div>
              </div>

              {notifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="font-medium">No orders yet</p>
                  <p className="text-sm">Orders will appear here when customers purchase your products</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                        notification.is_read 
                          ? 'bg-secondary/30 border-border/50' 
                          : 'bg-primary/10 border-primary/30'
                      }`}
                      onClick={() => !notification.is_read && markAsRead(notification.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">
                            New Order: {notification.order?.product?.name || 'Product'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            From: {notification.order?.buyer_name || notification.order?.buyer_email || 'Customer'}
                          </p>
                          {notification.order?.amount && (
                            <p className="text-sm font-medium text-primary">
                              ₹{notification.order.amount.toLocaleString('en-IN')}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">
                            {new Date(notification.created_at).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                          {!notification.is_read && (
                            <span className="inline-block w-2 h-2 rounded-full bg-primary mt-1" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ShopOperate;
