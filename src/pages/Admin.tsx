import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { useAnalytics } from '@/hooks/useAnalytics';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import VoidLogo from '@/components/VoidLogo';
import ThemeSelector from '@/components/admin/ThemeSelector';
import LinkManager from '@/components/admin/LinkManager';
import MediaUploader from '@/components/admin/MediaUploader';
import AnalyticsDashboard from '@/components/admin/AnalyticsDashboard';
import UsernameSettings from '@/components/admin/UsernameSettings';
import DecorationSelector from '@/components/admin/DecorationSelector';
import FontCustomizer from '@/components/admin/FontCustomizer';
import TemplateManager from '@/components/admin/TemplateManager';
import LivePreview from '@/components/admin/LivePreview';
import QRCodeShare from '@/components/admin/QRCodeShare';
import GreetingSettings from '@/components/admin/GreetingSettings';
import LinkCardStyleSelector from '@/components/admin/LinkCardStyleSelector';
import VoidSoundsTab from '@/components/admin/VoidSoundsTab';
import VoidShopTab from '@/components/admin/VoidShopTab';
import CustomizationPanel from '@/components/admin/CustomizationPanel';
import AtelierSelector from '@/components/admin/AtelierSelector';
import { LogOut, ExternalLink, Loader2, Eye, EyeOff, Crown, Shield, Music, ShoppingBag, Palette } from 'lucide-react';
import NotificationBell from '@/components/NotificationBell';
import BattleNotificationBell from '@/components/BattleNotificationBell';
import { useModeratorRole } from '@/hooks/useModeratorRole';
import { supabase } from '@/integrations/supabase/client';
import type { NameDecoration, AvatarDecoration, FontFamily, UserTier } from '@/types/database';
import type { LinkCardStyle } from '@/components/admin/LinkCardStyleSelector';

// Page effects options for inline selector
const pageEffects = [
  { value: 'none', label: 'None', tier: 'free' as const },
  { value: 'snow', label: 'Snow', tier: 'free' as const },
  { value: 'stars', label: 'Stars', tier: 'free' as const },
  { value: 'sakura', label: 'Sakura Petals', tier: 'free' as const },
  { value: 'confetti', label: 'Confetti', tier: 'premium' as const },
  { value: 'rain', label: 'Rain', tier: 'premium' as const },
  { value: 'embers', label: 'Embers', tier: 'premium' as const },
  { value: 'lightning-storm', label: 'Lightning', tier: 'premium' as const },
  { value: 'fireflies', label: 'Fireflies', tier: 'premium_plus' as const },
  { value: 'aurora', label: 'Aurora', tier: 'premium_plus' as const },
  { value: 'bubbles', label: 'Bubbles', tier: 'premium_plus' as const },
  { value: 'matrix', label: 'Matrix', tier: 'premium_plus' as const },
  { value: 'galaxy', label: 'Galaxy', tier: 'premium_plus' as const },
];

// Cursor presets
const cursorPresets = [
  { value: 'default', label: 'Default', preview: '🖱️' },
  { value: 'pointer', label: 'Pointer', preview: '👆' },
  { value: 'crosshair', label: 'Crosshair', preview: '➕' },
  { value: 'grab', label: 'Grab', preview: '✊' },
  { value: 'cell', label: 'Cell', preview: '⊞' },
];

// Gradient presets
const gradientPresets = [
  { value: '', label: 'None' },
  { value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', label: 'Purple' },
  { value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', label: 'Pink' },
  { value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', label: 'Ocean' },
  { value: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', label: 'Mint' },
];

const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const Admin = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { profile, links, loading: profileLoading, updateProfile, updateTheme, addLink, updateLink, deleteLink, reorderLinks } = useProfile();
  const { analytics, totalClicks, loading: analyticsLoading } = useAnalytics();
  const { hasAnyModRole } = useModeratorRole();
  const [isArtist, setIsArtist] = useState(false);
  
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [activeTab, setActiveTab] = useState<'profile' | 'username' | 'links' | 'media' | 'sounds' | 'shop' | 'templates' | 'share' | 'analytics'>('profile');
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name);
      setBio(profile.bio || '');
    }
  }, [profile]);

  useEffect(() => {
    if (user) {
      const checkArtist = async () => {
        const { data: roles } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .eq('role', 'artist');
        if (roles && roles.length > 0) { setIsArtist(true); return; }
        const { data: prof } = await supabase
          .from('profiles')
          .select('linked_artist_id')
          .eq('user_id', user.id)
          .single();
        if (prof?.linked_artist_id) setIsArtist(true);
      };
      checkArtist();
    }
  }, [user]);

  const handleSaveProfile = () => {
    updateProfile({ display_name: displayName, bio });
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !profile) {
    return null;
  }

  const profileUrl = profile.username 
    ? `/${profile.username}` 
    : '/demo';

  const userTier = (profile.tier as UserTier) || 'free';
  
  const canAccess = (requiredTier: 'free' | 'premium' | 'premium_plus'): boolean => {
    return tierHierarchy[userTier] >= tierHierarchy[requiredTier];
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: null },
    { id: 'username', label: 'Username', icon: null },
    { id: 'links', label: 'Links', icon: null },
    { id: 'media', label: 'Media', icon: null },
    { id: 'sounds', label: 'VoidSounds', icon: Music },
    { id: 'shop', label: 'VoidShop', icon: ShoppingBag },
    { id: 'templates', label: 'Templates', icon: null },
    { id: 'share', label: 'Share', icon: null },
    { id: 'analytics', label: 'Analytics', icon: null },
  ] as const;

  return (
    <div className="min-h-screen void-pattern">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
          <VoidLogo />
          <div className="flex items-center gap-1 sm:gap-4 overflow-x-auto">
            {isArtist && (
              <Link to="/artist-dashboard">
                <Button variant="outline" size="sm" className="gap-1 sm:gap-2 border-primary/50 text-primary hover:bg-primary/10 text-xs sm:text-sm px-2 sm:px-3">
                  <Music className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Artist Dashboard</span>
                  <span className="sm:hidden">Artist</span>
                </Button>
              </Link>
            )}
            {hasAnyModRole && (
              <Link to="/moderator">
                <Button variant="outline" size="sm" className="gap-1 sm:gap-2 border-blue-400/50 text-blue-400 hover:bg-blue-400/10 text-xs sm:text-sm px-2 sm:px-3">
                  <Shield className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Moderator</span>
                  <span className="sm:hidden">Mod</span>
                </Button>
              </Link>
            )}
            {userTier === 'owner' && (
              <Link to="/owner">
                <Button variant="outline" size="sm" className="gap-1 sm:gap-2 border-amber-400/50 text-amber-400 hover:bg-amber-400/10 text-xs sm:text-sm px-2 sm:px-3">
                  <Crown className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Owner Dashboard</span>
                  <span className="sm:hidden">Owner</span>
                </Button>
              </Link>
            )}
            <BattleNotificationBell />
            <NotificationBell />
            <Link to={profileUrl} target="_blank">
              <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3">
                <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">View Page</span>
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-1 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3">
              <LogOut className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Admin Panel</h1>
            {userTier === 'free' && (
              <Link to="/upgrade" className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-1">
                <Crown className="h-3 w-3" />
                Upgrade to Premium
              </Link>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPreview(!showPreview)}
            className="gap-2"
          >
            {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1.5 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-3 px-3 sm:mx-0 sm:px-0 scrollbar-hide">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab(tab.id)}
                className={`gap-1.5 whitespace-nowrap text-xs sm:text-sm flex-shrink-0 ${activeTab === tab.id ? 'bg-primary' : ''}`}
              >
                {Icon && <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                {tab.label}
              </Button>
            );
          })}
        </div>

        {/* Main Content with Preview */}
        <div className={`grid gap-6 ${showPreview ? 'lg:grid-cols-[1fr,350px]' : ''}`}>
          <div className="space-y-6">

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="glass-card p-6 space-y-6">
            <h2 className="text-xl font-display font-semibold text-foreground">Edit Profile</h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="bg-secondary border-border resize-none"
                />
              </div>

              <Button onClick={handleSaveProfile} className="bg-gradient-glow">
                Save Profile
              </Button>
            </div>

            <div className="border-t border-border/50 pt-6">
              <AtelierSelector
                currentTheme={profile.theme}
                userTier={userTier}
                onApply={(patch) => updateProfile(patch)}
              />
            </div>

            <div className="border-t border-border/50 pt-6">
              <h3 className="text-lg font-display font-semibold text-foreground mb-4">Theme</h3>
              <ThemeSelector 
                currentTheme={profile.theme} 
                onThemeChange={updateTheme}
                userTier={userTier}
              />
            </div>

            <DecorationSelector
              nameDecoration={profile.name_decoration}
              avatarDecoration={profile.avatar_decoration}
              onNameDecorationChange={(decoration: NameDecoration) => updateProfile({ name_decoration: decoration })}
              onAvatarDecorationChange={(decoration: AvatarDecoration) => updateProfile({ avatar_decoration: decoration })}
              userTier={userTier}
            />

            <FontCustomizer
              fontFamily={profile.font_family}
              fontColor={profile.font_color}
              bioFontColor={profile.bio_font_color}
              customFontUrl={profile.custom_font_url}
              onFontFamilyChange={(font: FontFamily) => updateProfile({ font_family: font })}
              onFontColorChange={(color: string) => updateProfile({ font_color: color })}
              onBioFontColorChange={(color: string) => updateProfile({ bio_font_color: color })}
              onCustomFontUrlChange={(url: string | null) => updateProfile({ custom_font_url: url })}
            />

            <LinkCardStyleSelector
              currentStyle={profile.link_card_style}
              onStyleChange={(style: LinkCardStyle) => updateProfile({ link_card_style: style })}
              userTier={userTier}
            />

            <GreetingSettings
              greetingEnabled={profile.greeting_enabled || false}
              greetingMessage={profile.greeting_message}
              onUpdate={updateProfile}
            />

            {/* Inline Customization Section */}
            <div className="border-t border-border/50 pt-6 space-y-6">
              <h3 className="text-lg font-display font-semibold text-foreground">Page Customization</h3>
              
              {/* Page Effects */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Page Effects</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {pageEffects.map((effect) => {
                    const isLocked = !canAccess(effect.tier);
                    const isSelected = profile.page_effect === effect.value;
                    return (
                      <button
                        key={effect.value}
                        onClick={() => !isLocked && updateProfile({ page_effect: effect.value })}
                        disabled={isLocked}
                        className={`relative p-2 rounded-lg border transition-all text-xs ${
                          isSelected
                            ? 'border-primary bg-primary/20'
                            : isLocked
                            ? 'border-border/50 opacity-50 cursor-not-allowed'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {effect.label}
                        {isLocked && <span className="ml-1 text-[10px]">🔒</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Cursor */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Custom Cursor</Label>
                <div className="flex flex-wrap gap-2">
                  {cursorPresets.map((cursor) => (
                    <button
                      key={cursor.value}
                      onClick={() => updateProfile({ custom_cursor: cursor.value })}
                      className={`p-2 rounded-lg border transition-all ${
                        profile.custom_cursor === cursor.value
                          ? 'border-primary bg-primary/20'
                          : 'border-border hover:border-primary/50'
                      }`}
                      title={cursor.label}
                    >
                      <span className="text-lg">{cursor.preview}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Background Gradient */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Background Gradient</Label>
                <div className="flex flex-wrap gap-2">
                  {gradientPresets.map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => updateProfile({ custom_gradient: preset.value || null })}
                      className={`h-10 w-16 rounded-lg border transition-all overflow-hidden ${
                        profile.custom_gradient === preset.value
                          ? 'border-primary ring-2 ring-primary/30'
                          : 'border-border hover:border-primary/50'
                      }`}
                      title={preset.label}
                    >
                      {preset.value ? (
                        <div className="w-full h-full" style={{ background: preset.value }} />
                      ) : (
                        <div className="w-full h-full bg-secondary/50 flex items-center justify-center text-[10px] text-muted-foreground">
                          None
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Username Tab */}
        {activeTab === 'username' && (
          <UsernameSettings
            profile={profile}
            onUpdateProfile={updateProfile}
          />
        )}

        {/* Links Tab */}
        {activeTab === 'links' && (
          <LinkManager
            links={links}
            onAdd={addLink}
            onUpdate={updateLink}
            onDelete={deleteLink}
            onReorder={reorderLinks}
          />
        )}

        {/* Media Tab */}
        {activeTab === 'media' && (
          <MediaUploader
            profile={profile}
            onUpdateProfile={updateProfile}
          />
        )}

        {/* VoidSounds Tab */}
        {activeTab === 'sounds' && (
          <VoidSoundsTab
            profile={profile}
            onUpdateProfile={updateProfile}
          />
        )}

        {/* VoidShop Tab */}
        {activeTab === 'shop' && (
          <VoidShopTab profile={profile} />
        )}

        {/* Templates Tab */}
        {activeTab === 'templates' && (
          <TemplateManager
            profile={profile}
            onApplyTemplate={(templateData) => updateProfile(templateData)}
          />
        )}

        {/* Share Tab */}
        {activeTab === 'share' && (
          <QRCodeShare profile={profile} />
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <AnalyticsDashboard
            analytics={analytics}
            totalClicks={totalClicks}
            loading={analyticsLoading}
          />
        )}
          </div>

          {/* Live Preview Sidebar */}
          {showPreview && (
            <div className="hidden lg:block sticky top-24 self-start">
              <LivePreview profile={profile} links={links} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
