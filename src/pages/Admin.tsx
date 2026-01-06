import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useModeratorRole } from '@/hooks/useModeratorRole';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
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
import LinkCardStyleSelector from '@/components/admin/LinkCardStyleSelector';
import CursorSelector from '@/components/admin/CursorSelector';
import GreetingSettings from '@/components/admin/GreetingSettings';
import PageEffectSelector from '@/components/admin/PageEffectSelector';
import { LogOut, ExternalLink, Loader2, Eye, EyeOff, Crown, Shield, ShieldCheck } from 'lucide-react';
import type { NameDecoration, AvatarDecoration, FontFamily, UserTier, LinkCardStyle, CursorStyle, PageEffect } from '@/types/database';

const Admin = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { profile, links, loading: profileLoading, updateProfile, updateTheme, addLink, updateLink, deleteLink, reorderLinks } = useProfile();
  const { analytics, totalClicks, loading: analyticsLoading } = useAnalytics();
  const { hasAnyModRole, isAdmin, isOwner, isModerator, isPlatformModerator } = useModeratorRole();
  
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [activeTab, setActiveTab] = useState<'profile' | 'username' | 'links' | 'media' | 'templates' | 'share' | 'analytics'>('profile');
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
    ? `/voidlinks/${profile.username}` 
    : '/demo';

  const userTier = (profile.tier as UserTier) || 'free';

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'username', label: 'Username' },
    { id: 'links', label: 'Links' },
    { id: 'media', label: 'Media' },
    { id: 'templates', label: 'Templates' },
    { id: 'share', label: 'Share' },
    { id: 'analytics', label: 'Analytics' },
  ] as const;

  return (
    <div className="min-h-screen void-pattern flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <VoidLogo />
          <div className="flex items-center gap-4">
            {/* Role-based dashboard links */}
            {(isModerator || isPlatformModerator) && !isAdmin && !isOwner && (
              <Link to="/moderator-dashboard">
                <Button variant="outline" size="sm" className="gap-2 border-blue-400/50 text-blue-400 hover:bg-blue-400/10">
                  <Shield className="h-4 w-4" />
                  Moderator
                </Button>
              </Link>
            )}
            {isAdmin && !isOwner && (
              <Link to="/admin-dashboard">
                <Button variant="outline" size="sm" className="gap-2 border-purple-400/50 text-purple-400 hover:bg-purple-400/10">
                  <ShieldCheck className="h-4 w-4" />
                  Admin Dashboard
                </Button>
              </Link>
            )}
            {userTier === 'owner' && (
              <Link to="/owner">
                <Button variant="outline" size="sm" className="gap-2 border-amber-400/50 text-amber-400 hover:bg-amber-400/10">
                  <Crown className="h-4 w-4" />
                  Owner Dashboard
                </Button>
              </Link>
            )}
            <Link to={profileUrl} target="_blank">
              <Button variant="ghost" size="sm" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                View Page
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-2">
              <LogOut className="h-4 w-4" />
              Sign Out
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
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'ghost'}
              onClick={() => setActiveTab(tab.id)}
              className={activeTab === tab.id ? 'bg-primary' : ''}
            >
              {tab.label}
            </Button>
          ))}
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

            {/* Link Card Style */}
            <LinkCardStyleSelector
              selectedStyle={(profile.link_card_style as LinkCardStyle) || 'default'}
              onStyleChange={(style: LinkCardStyle) => updateProfile({ link_card_style: style })}
              userTier={userTier}
            />

            {/* Custom Cursor */}
            <CursorSelector
              selectedCursor={(profile.custom_cursor as CursorStyle) || 'default'}
              onCursorChange={(cursor: CursorStyle) => updateProfile({ custom_cursor: cursor })}
              userTier={userTier}
            />

            {/* Visitor Greeting */}
            <GreetingSettings
              greetingMessage={profile.greeting_message}
              greetingEnabled={profile.greeting_enabled || false}
              onSave={(message, enabled) => updateProfile({ greeting_message: message, greeting_enabled: enabled })}
              userTier={userTier}
            />

            {/* Page Effects */}
            <PageEffectSelector
              selectedEffect={(profile.page_effect as PageEffect) || 'none'}
              onEffectChange={(effect: PageEffect) => updateProfile({ page_effect: effect })}
              userTier={userTier}
            />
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

      <Footer />
    </div>
  );
};

export default Admin;
