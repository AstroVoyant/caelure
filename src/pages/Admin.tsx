import { useEffect, useState } from 'react';
import { useNavigate, Link } from '@/lib/router-compat';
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
import TypographyPicker from '@/components/admin/TypographyPicker';
import AmbienceSelector from '@/components/admin/AmbienceSelector';
import TemplateManager from '@/components/admin/TemplateManager';
import LivePreview from '@/components/admin/LivePreview';
import QRCodeShare from '@/components/admin/QRCodeShare';
import GreetingSettings from '@/components/admin/GreetingSettings';
import LinkCardStyleSelector from '@/components/admin/LinkCardStyleSelector';
import VoidSoundsTab from '@/components/admin/VoidSoundsTab';
import VoidShopTab from '@/components/admin/VoidShopTab';
import AtelierSelector from '@/components/admin/AtelierSelector';
import DiscretionPanel from '@/components/admin/DiscretionPanel';
import EnquiriesInbox from '@/components/admin/EnquiriesInbox';
import CallingCard from '@/components/admin/CallingCard';
import { LogOut, ExternalLink, Loader2, Eye, EyeOff, Crown, Shield, Music, ShoppingBag, Palette } from 'lucide-react';
import NotificationBell from '@/components/NotificationBell';

import { useModeratorRole } from '@/hooks/useModeratorRole';
import { haptic } from '@/lib/haptics';
import { supabase } from '@/integrations/supabase/client';
import type { NameDecoration, AvatarDecoration, FontFamily, UserTier } from '@/types/database';
import type { LinkCardStyle } from '@/components/admin/LinkCardStyleSelector';

// Page effects removed — luxury aesthetic favors stillness over particle ornaments.

// Custom cursors and background gradients removed — restraint over ornament.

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
  const [activeTab, setActiveTab] = useState<'profile' | 'username' | 'links' | 'media' | 'sounds' | 'shop' | 'templates' | 'share' | 'discretion' | 'analytics'>('profile');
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
    haptic('success');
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
    { id: 'sounds', label: 'Le Conservatoire', icon: Music },
    { id: 'shop', label: 'VoidShop', icon: ShoppingBag },
    { id: 'templates', label: 'Templates', icon: null },
    { id: 'share', label: 'Share', icon: null },
    { id: 'discretion', label: 'Discretion', icon: null },
    { id: 'analytics', label: 'Analytics', icon: null },
  ] as const;

  return (
    <div className="min-h-[100dvh] void-pattern">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="container mx-auto px-3 sm:px-4 pb-3 sm:pb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <VoidLogo />
          <div className="flex items-center gap-1 sm:gap-4 overflow-x-auto min-w-0 max-w-full justify-end flex-1 scrollbar-hide">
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
                <Button variant="outline" size="sm" className="gap-1 sm:gap-2 border-border/70 text-muted-foreground hover:text-foreground hover:bg-secondary/60 text-xs sm:text-sm px-2 sm:px-3">
                  <Shield className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Moderator</span>
                  <span className="sm:hidden">Mod</span>
                </Button>
              </Link>
            )}
            {userTier === 'owner' && (
              <Link to="/owner">
                <Button variant="outline" size="sm" className="gap-1 sm:gap-2 border-primary/50 text-primary hover:bg-primary/10 text-xs sm:text-sm px-2 sm:px-3">
                  <Crown className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Owner Dashboard</span>
                  <span className="sm:hidden">Owner</span>
                </Button>
              </Link>
            )}
            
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
                onClick={() => { haptic('selection'); setActiveTab(tab.id); }}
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

              <Button onClick={handleSaveProfile} className="bg-primary text-primary-foreground">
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

            <TypographyPicker
              fontFamily={profile.font_family}
              fontColor={profile.font_color}
              bioFontColor={profile.bio_font_color}
              customFontUrl={profile.custom_font_url}
              onFontFamilyChange={(font: FontFamily) => updateProfile({ font_family: font })}
              onFontColorChange={(color: string | null) => updateProfile({ font_color: color })}
              onBioFontColorChange={(color: string | null) => updateProfile({ bio_font_color: color })}
              onCustomFontUrlChange={(url: string | null) => updateProfile({ custom_font_url: url })}
            />

            <LinkCardStyleSelector
              currentStyle={(profile.link_card_style as LinkCardStyle) || 'default'}
              onStyleChange={(style: LinkCardStyle) => updateProfile({ link_card_style: style })}
              userTier={userTier}
            />

            <AmbienceSelector
              current={profile.page_effect}
              onChange={(value) => updateProfile({ page_effect: value })}
            />

            <GreetingSettings
              greetingEnabled={profile.greeting_enabled || false}
              greetingMessage={profile.greeting_message}
              onUpdate={updateProfile}
            />

            {/* Custom cursors and gradients removed — the House keeps its surfaces plain. */}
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
            analytics={analytics}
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
          <div className="space-y-6">
            <CallingCard profile={profile} />
            <QRCodeShare profile={profile} />
          </div>
        )}

        {/* Discretion Tab */}
        {activeTab === 'discretion' && (
          <div className="space-y-6">
            <DiscretionPanel profile={profile} onUpdate={updateProfile} />
            <EnquiriesInbox profileId={profile.id} />
          </div>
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
