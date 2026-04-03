import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import NotificationBell from '@/components/NotificationBell';
import BattleNotificationBell from '@/components/BattleNotificationBell';
import PlatformNotificationBell from '@/components/PlatformNotificationBell';
import { 
  Eye, Link2, Swords, ShoppingBag, Music, Settings, 
  Crown, ExternalLink, Loader2, TrendingUp, Users, BarChart3,
  Palette, Store, Award, ArrowRight
} from 'lucide-react';

interface DashboardStats {
  profileViews: number;
  totalClicks: number;
  battleWins: number;
  battleLosses: number;
  battleRating: number;
  totalOrders: number;
  isArtist: boolean;
  totalTracks: number;
  totalSubscribers: number;
  displayName: string;
  username: string | null;
  avatarUrl: string | null;
  tier: string;
}

const Home = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileId, setProfileId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/');
      return;
    }
    if (user) fetchStats();
  }, [user, authLoading]);

  const fetchStats = async () => {
    if (!user) return;
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('id, display_name, username, avatar_url, tier, battle_wins, battle_losses, battle_rating, linked_artist_id')
        .eq('user_id', user.id)
        .single();

      if (!profile) { setLoading(false); return; }
      setProfileId(profile.id);

      const [viewsRes, clicksRes, ordersRes] = await Promise.all([
        supabase.from('profile_views').select('id', { count: 'exact', head: true }).eq('profile_id', profile.id),
        supabase.from('social_links').select('id').eq('profile_id', profile.id).eq('is_active', true),
        supabase.from('orders').select('id', { count: 'exact', head: true }).eq('seller_profile_id', profile.id),
      ]);

      let artistStats = { isArtist: false, totalTracks: 0, totalSubscribers: 0 };
      if (profile.linked_artist_id) {
        const { data: artist } = await supabase
          .from('artists')
          .select('total_subscribers')
          .eq('id', profile.linked_artist_id)
          .single();
        const { count: trackCount } = await supabase
          .from('music_library')
          .select('id', { count: 'exact', head: true })
          .eq('uploaded_by', user.id);
        artistStats = {
          isArtist: true,
          totalTracks: trackCount || 0,
          totalSubscribers: artist?.total_subscribers || 0,
        };
      }

      setStats({
        profileViews: viewsRes.count || 0,
        totalClicks: clicksRes.data?.length || 0,
        battleWins: profile.battle_wins || 0,
        battleLosses: profile.battle_losses || 0,
        battleRating: profile.battle_rating || 1000,
        totalOrders: ordersRes.count || 0,
        displayName: profile.display_name,
        username: profile.username,
        avatarUrl: profile.avatar_url,
        tier: profile.tier,
        ...artistStats,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!stats) return null;

  const quickActions = [
    { icon: Settings, label: 'Edit Profile', path: '/admin', color: 'text-primary' },
    { icon: Palette, label: 'Customize', path: '/customize', color: 'text-purple-400' },
    { icon: Store, label: 'My Shop', path: '/shop-operate', color: 'text-green-400' },
    { icon: Music, label: 'VoidSounds', path: '/voidsounds', color: 'text-blue-400' },
    { icon: Swords, label: 'Battles', path: '/battles', color: 'text-red-400' },
    { icon: TrendingUp, label: 'Upgrade', path: '/upgrade', color: 'text-amber-400' },
  ];

  return (
    <div className="min-h-screen void-pattern pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <VoidLogo />
          </div>
          <div className="flex items-center gap-2">
            <PlatformNotificationBell />
            <NotificationBell />
            <BattleNotificationBell />
            {stats.username && (
              <Link to={`/${stats.username}`}>
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                  <ExternalLink className="h-4 w-4" />
                  View Page
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Greeting */}
        <div className="mb-8">
          <div className="flex items-center gap-4">
            {stats.avatarUrl && (
              <img src={stats.avatarUrl} alt="" className="w-14 h-14 rounded-full border-2 border-primary/30 object-cover" />
            )}
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {getGreeting()}, {stats.displayName}!
              </h1>
              <p className="text-muted-foreground flex items-center gap-2">
                {stats.username && <span>@{stats.username}</span>}
                <span className="capitalize text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                  {stats.tier.replace('_', ' ')}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-4 text-center">
              <Eye className="h-5 w-5 mx-auto mb-1 text-blue-400" />
              <p className="text-2xl font-bold text-foreground">{stats.profileViews}</p>
              <p className="text-xs text-muted-foreground">Profile Views</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-4 text-center">
              <Link2 className="h-5 w-5 mx-auto mb-1 text-green-400" />
              <p className="text-2xl font-bold text-foreground">{stats.totalClicks}</p>
              <p className="text-xs text-muted-foreground">Active Links</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-4 text-center">
              <Swords className="h-5 w-5 mx-auto mb-1 text-red-400" />
              <p className="text-2xl font-bold text-foreground">{stats.battleWins}W / {stats.battleLosses}L</p>
              <p className="text-xs text-muted-foreground">Battle Record</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-4 text-center">
              <ShoppingBag className="h-5 w-5 mx-auto mb-1 text-amber-400" />
              <p className="text-2xl font-bold text-foreground">{stats.totalOrders}</p>
              <p className="text-xs text-muted-foreground">Orders</p>
            </CardContent>
          </Card>
        </div>

        {/* Artist Stats */}
        {stats.isArtist && (
          <Card className="mb-8 bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Music className="h-5 w-5 text-primary" />
                Artist Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalTracks}</p>
                  <p className="text-xs text-muted-foreground">Tracks Uploaded</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalSubscribers}</p>
                  <p className="text-xs text-muted-foreground">Subscribers</p>
                </div>
              </div>
              <Link to="/artist-dashboard">
                <Button variant="outline" size="sm" className="mt-3 gap-1">
                  Go to Artist Dashboard <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-8">
          {quickActions.map((action) => (
            <Link key={action.path} to={action.path}>
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/30 transition-all cursor-pointer group">
                <CardContent className="p-4 flex flex-col items-center gap-2">
                  <action.icon className={`h-6 w-6 ${action.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors text-center">
                    {action.label}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Battle Rating */}
        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Award className="h-6 w-6 text-amber-400" />
              <div>
                <p className="font-semibold text-foreground">Battle Rating</p>
                <p className="text-xs text-muted-foreground">Your competitive ranking</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-amber-400">{stats.battleRating}</p>
              <Link to="/battles">
                <Button variant="link" size="sm" className="text-xs p-0 h-auto">
                  View Battles <ArrowRight className="h-3 w-3 ml-1" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;
