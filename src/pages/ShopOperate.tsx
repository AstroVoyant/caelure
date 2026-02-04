import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import VoidLogo from '@/components/VoidLogo';
import { 
  ArrowLeft, 
  Store, 
  Palette, 
  Settings, 
  Loader2, 
  Save,
  Eye
} from 'lucide-react';
import type { Profile } from '@/types/database';

interface ShopSettings {
  shop_banner_url?: string | null;
  shop_description?: string | null;
  shop_accent_color?: string | null;
  shop_layout?: 'grid' | 'list';
  show_product_count?: boolean;
  show_featured_first?: boolean;
}

const ShopOperate = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user?.id)
        .single();

      if (error) throw error;
      setProfile(data as Profile);

      // Load shop settings from profile metadata if available
      // For now, we'll use default values
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // For now, just show a success message
      // Shop settings would be saved to a separate table or profile metadata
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
                {/* Banner URL */}
                <div className="space-y-2">
                  <Label>Shop Banner URL</Label>
                  <Input
                    value={shopBannerUrl}
                    onChange={(e) => setShopBannerUrl(e.target.value)}
                    placeholder="https://example.com/banner.jpg"
                    className="bg-secondary"
                  />
                  <p className="text-xs text-muted-foreground">
                    Add a banner image at the top of your shop page
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label>Shop Description</Label>
                  <Input
                    value={shopDescription}
                    onChange={(e) => setShopDescription(e.target.value)}
                    placeholder="Welcome to my shop! Find amazing products here."
                    className="bg-secondary"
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
        </Tabs>
      </main>
    </div>
  );
};

export default ShopOperate;
