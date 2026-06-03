import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { 
  ArrowLeft, Users, Shield, AlertTriangle, Award, Loader2, Search, 
  Crown, Gem, User, CheckCircle, XCircle, Clock, Trash2, Plus,
  TrendingUp, BarChart3, Calendar, UserPlus, Activity, ShieldCheck, FileCheck,
  Music, Tag, FileText, Bell, Sparkles
} from 'lucide-react';
import { ATELIERS } from '@/data/ateliers';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';
import ModeratorActions from '@/components/admin/ModeratorActions';
import CopyrightManagement from '@/components/admin/CopyrightManagement';
import ArtistManagement from '@/components/admin/ArtistManagement';
import ArtistApplications from '@/components/admin/ArtistApplications';
import DiscountCodesManager from '@/components/admin/DiscountCodesManager';
import LegalPagesEditor from '@/components/admin/LegalPagesEditor';
import NotificationSender from '@/components/admin/NotificationSender';
import MembershipApplicationsPanel from '@/components/admin/MembershipApplicationsPanel';
import type { UserTier } from '@/types/database';
import type { AppRole } from '@/hooks/useModeratorRole';

interface UserProfile {
  id: string;
  user_id: string;
  display_name: string;
  username: string | null;
  tier: UserTier;
  created_at: string;
}

interface BadgeData {
  id: string;
  name: string;
  display_name: string;
  icon: string;
  color: string;
  description: string | null;
}

interface Report {
  id: string;
  profile_id: string;
  reporter_email: string;
  reason: string;
  description: string | null;
  status: string;
  resolution_notes: string | null;
  created_at: string;
  profiles?: { display_name: string; username: string | null };
}

interface ProfileBadge {
  id: string;
  profile_id: string;
  badge_id: string;
  awarded_at: string;
  badges: BadgeData;
}

interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  assigned_at: string;
}

interface DailySignup {
  date: string;
  signups: number;
}

interface ModeratorAction {
  id: string;
  moderator_id: string;
  target_profile_id: string;
  action_type: string;
  reason: string | null;
  created_at: string;
}

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('analytics');
  
  // Users state
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [userBadges, setUserBadges] = useState<ProfileBadge[]>([]);
  const [allBadges, setAllBadges] = useState<BadgeData[]>([]);
  const [badgeDialogOpen, setBadgeDialogOpen] = useState(false);
  const [tierDialogOpen, setTierDialogOpen] = useState(false);
  const [newTier, setNewTier] = useState<UserTier>('free');
  const [selectedBadgeToAdd, setSelectedBadgeToAdd] = useState<string>('');
  
  // Reports state
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [reportStatus, setReportStatus] = useState('pending');

  // Analytics state
  const [dailySignups, setDailySignups] = useState<DailySignup[]>([]);
  const [totalViews, setTotalViews] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);
  const [recentActions, setRecentActions] = useState<ModeratorAction[]>([]);

  // Roles state
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [selectedRoleUser, setSelectedRoleUser] = useState<UserProfile | null>(null);
  const [selectedRole, setSelectedRole] = useState<AppRole | ''>('');

  useEffect(() => {
    if (!authLoading && user) {
      checkOwnerStatus();
    } else if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading]);

  const checkOwnerStatus = async () => {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('tier')
        .eq('user_id', user!.id)
        .single();

      if (error) throw error;
      
      if (profile?.tier === 'owner') {
        setIsOwner(true);
        fetchAllData();
      } else {
        toast({ title: 'Access denied', description: 'Owner access required', variant: 'destructive' });
        navigate('/admin');
      }
    } catch (error) {
      console.error('Error checking owner status:', error);
      navigate('/admin');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllData = async () => {
    await Promise.all([
      fetchUsers(), 
      fetchReports(), 
      fetchBadges(), 
      fetchAnalytics(),
      fetchUserRoles(),
      fetchModeratorActions()
    ]);
  };

  const fetchAnalytics = async () => {
    try {
      // Fetch daily signups for the last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('created_at')
        .gte('created_at', thirtyDaysAgo.toISOString());

      if (!profilesError && profiles) {
        // Group by date
        const signupsByDate: Record<string, number> = {};
        profiles.forEach(p => {
          const date = new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          signupsByDate[date] = (signupsByDate[date] || 0) + 1;
        });

        // Generate last 14 days for chart
        const chartData: DailySignup[] = [];
        for (let i = 13; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          chartData.push({
            date: dateStr,
            signups: signupsByDate[dateStr] || 0,
          });
        }
        setDailySignups(chartData);
      }

      // Fetch total views
      const { count: viewsCount } = await supabase
        .from('profile_views')
        .select('*', { count: 'exact', head: true });
      setTotalViews(viewsCount || 0);

      // Fetch total clicks
      const { count: clicksCount } = await supabase
        .from('link_clicks')
        .select('*', { count: 'exact', head: true });
      setTotalClicks(clicksCount || 0);

    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const fetchModeratorActions = async () => {
    try {
      const { data, error } = await supabase
        .from('moderator_actions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (!error && data) {
        setRecentActions(data as ModeratorAction[]);
      }
    } catch (error) {
      console.error('Error fetching moderator actions:', error);
    }
  };

  const fetchUserRoles = async () => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .order('assigned_at', { ascending: false });

      if (!error && data) {
        setUserRoles(data as UserRole[]);
      }
    } catch (error) {
      console.error('Error fetching user roles:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, user_id, display_name, username, tier, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUsers(data as UserProfile[]);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchReports = async () => {
    try {
      const { data, error } = await supabase
        .from('reports')
        .select(`
          id, profile_id, reporter_email, reason, description, status, resolution_notes, created_at,
          profiles!reports_profile_id_fkey (display_name, username)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReports(data as Report[]);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const fetchBadges = async () => {
    try {
      const { data, error } = await supabase
        .from('badges')
        .select('*')
        .order('name');

      if (error) throw error;
      setAllBadges(data as BadgeData[]);
    } catch (error) {
      console.error('Error fetching badges:', error);
    }
  };

  const fetchUserBadges = async (profileId: string) => {
    try {
      const { data, error } = await supabase
        .from('profile_badges')
        .select(`
          id, profile_id, badge_id, awarded_at,
          badges (id, name, display_name, icon, color, description)
        `)
        .eq('profile_id', profileId);

      if (error) throw error;
      setUserBadges(data as ProfileBadge[]);
    } catch (error) {
      console.error('Error fetching user badges:', error);
    }
  };

  const handleUserSelect = async (userProfile: UserProfile) => {
    setSelectedUser(userProfile);
    setNewTier(userProfile.tier);
    await fetchUserBadges(userProfile.id);
    setBadgeDialogOpen(true);
  };

  const handleTierChange = async () => {
    if (!selectedUser) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ tier: newTier })
        .eq('id', selectedUser.id);

      if (error) throw error;

      // Auto-assign or remove tier badges
      await handleTierBadgeAssignment(selectedUser.id, newTier);
      
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, tier: newTier } : u));
      setSelectedUser({ ...selectedUser, tier: newTier });
      toast({ title: 'Tier updated successfully!' });
      setTierDialogOpen(false);
    } catch (error) {
      console.error('Error updating tier:', error);
      toast({ title: 'Failed to update tier', variant: 'destructive' });
    }
  };

  const handleTierBadgeAssignment = async (profileId: string, tier: UserTier) => {
    const tierBadgeMap: Record<string, string> = {
      premium: 'premium',
      premium_plus: 'premium_plus',
      owner: 'owner',
    };

    // First, remove all tier-related badges
    const tierBadgeNames = ['premium', 'premium_plus', 'owner'];
    
    for (const badgeName of tierBadgeNames) {
      const badge = allBadges.find(b => b.name === badgeName);
      if (badge) {
        await supabase
          .from('profile_badges')
          .delete()
          .eq('profile_id', profileId)
          .eq('badge_id', badge.id);
      }
    }

    // Then assign the appropriate badge for the new tier
    if (tier !== 'free' && tierBadgeMap[tier]) {
      const badge = allBadges.find(b => b.name === tierBadgeMap[tier]);
      if (badge) {
        await supabase
          .from('profile_badges')
          .insert({
            profile_id: profileId,
            badge_id: badge.id,
            awarded_by: 'system',
          });
      }
    }

    // Refresh user badges
    await fetchUserBadges(profileId);
  };

  const handleAddBadge = async () => {
    if (!selectedUser || !selectedBadgeToAdd) return;

    try {
      const { error } = await supabase
        .from('profile_badges')
        .insert({
          profile_id: selectedUser.id,
          badge_id: selectedBadgeToAdd,
          awarded_by: user?.email || 'owner',
        });

      if (error) throw error;
      
      await fetchUserBadges(selectedUser.id);
      setSelectedBadgeToAdd('');
      toast({ title: 'Badge awarded successfully!' });
    } catch (error) {
      console.error('Error adding badge:', error);
      toast({ title: 'Failed to award badge', variant: 'destructive' });
    }
  };

  const handleRemoveBadge = async (badgeId: string) => {
    if (!selectedUser) return;

    try {
      const { error } = await supabase
        .from('profile_badges')
        .delete()
        .eq('profile_id', selectedUser.id)
        .eq('badge_id', badgeId);

      if (error) throw error;
      
      await fetchUserBadges(selectedUser.id);
      toast({ title: 'Badge removed successfully!' });
    } catch (error) {
      console.error('Error removing badge:', error);
      toast({ title: 'Failed to remove badge', variant: 'destructive' });
    }
  };

  const handleReportSelect = (report: Report) => {
    setSelectedReport(report);
    setReportStatus(report.status);
    setResolutionNotes(report.resolution_notes || '');
    setReportDialogOpen(true);
  };

  const handleReportUpdate = async () => {
    if (!selectedReport) return;

    try {
      const updates: Record<string, unknown> = {
        status: reportStatus,
        resolution_notes: resolutionNotes,
      };

      if (reportStatus === 'resolved') {
        updates.resolved_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('reports')
        .update(updates)
        .eq('id', selectedReport.id);

      if (error) throw error;
      
      await fetchReports();
      setReportDialogOpen(false);
      toast({ title: 'Report updated successfully!' });
    } catch (error) {
      console.error('Error updating report:', error);
      toast({ title: 'Failed to update report', variant: 'destructive' });
    }
  };

  const handleAssignRole = async () => {
    if (!selectedRoleUser || !selectedRole) return;

    try {
      const { error } = await supabase
        .from('user_roles')
        .insert({
          user_id: selectedRoleUser.user_id,
          role: selectedRole,
          assigned_by: user?.id,
        });

      if (error) throw error;

      await fetchUserRoles();
      setRoleDialogOpen(false);
      setSelectedRole('');
      toast({ title: 'Role assigned successfully!' });
    } catch (error) {
      console.error('Error assigning role:', error);
      toast({ title: 'Failed to assign role', variant: 'destructive' });
    }
  };

  const handleRemoveRole = async (roleId: string) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('id', roleId);

      if (error) throw error;

      await fetchUserRoles();
      toast({ title: 'Role removed successfully!' });
    } catch (error) {
      console.error('Error removing role:', error);
      toast({ title: 'Failed to remove role', variant: 'destructive' });
    }
  };

  const filteredUsers = users.filter(u => 
    u.display_name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.username?.toLowerCase().includes(userSearch.toLowerCase())
  );

  const getTierIcon = (tier: UserTier) => {
    switch (tier) {
      case 'owner': return <Crown className="h-4 w-4 text-amber-400" />;
      case 'premium_plus': return <Gem className="h-4 w-4 text-amber-400" />;
      case 'premium': return <Gem className="h-4 w-4 text-pink-400" />;
      default: return <User className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-amber-500" />;
    }
  };

  const getUserFromRole = (userId: string) => {
    return users.find(u => u.user_id === userId);
  };

  const chartConfig = {
    signups: {
      label: "Signups",
      color: "hsl(var(--primary))",
    },
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isOwner) {
    return null;
  }

  const todaySignups = users.filter(u => 
    new Date(u.created_at).toDateString() === new Date().toDateString()
  ).length;

  const weekSignups = users.filter(u => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(u.created_at) >= weekAgo;
  }).length;

  return (
    <div className="min-h-screen void-pattern">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/admin">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Admin
              </Button>
            </Link>
            <VoidLogo />
          </div>
          <Badge variant="outline" className="border-amber-400 text-amber-400">
            <Crown className="h-3 w-3 mr-1" />
            Owner Dashboard
          </Badge>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">Owner Dashboard</h1>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Users</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                {users.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Today</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-green-500" />
                +{todaySignups}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>This Week</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-500" />
                +{weekSignups}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Views</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Activity className="h-5 w-5 text-cyan-500" />
                {totalViews.toLocaleString()}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Clicks</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-purple-500" />
                {totalClicks.toLocaleString()}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Reports</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-400" />
                {reports.filter(r => r.status === 'pending').length}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 flex-wrap h-auto gap-1 overflow-x-auto">
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="roles" className="gap-2">
              <ShieldCheck className="h-4 w-4" />
              Roles
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <AlertTriangle className="h-4 w-4" />
              Reports
              {reports.filter(r => r.status === 'pending').length > 0 && (
                <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                  {reports.filter(r => r.status === 'pending').length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="badges" className="gap-2">
              <Award className="h-4 w-4" />
              Badges
            </TabsTrigger>
            <TabsTrigger value="copyright" className="gap-2">
              <FileCheck className="h-4 w-4" />
              Copyright
            </TabsTrigger>
            <TabsTrigger value="artists" className="gap-2">
              <Music className="h-4 w-4" />
              Artists
            </TabsTrigger>
            <TabsTrigger value="applications" className="gap-2">
              <UserPlus className="h-4 w-4" />
              Applications
            </TabsTrigger>
            <TabsTrigger value="discounts" className="gap-2">
              <Tag className="h-4 w-4" />
              Discounts
            </TabsTrigger>
            <TabsTrigger value="legal" className="gap-2">
              <FileText className="h-4 w-4" />
              Legal
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="memberships" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Memberships
            </TabsTrigger>
            <TabsTrigger value="ateliers" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Ateliers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="memberships">
            <div className="mb-4 flex justify-end">
              <Link to="/membership-review">
                <Button variant="outline" size="sm" className="border-[#d4b787]/40 text-[#d4b787] hover:bg-[#d4b787]/10">
                  <Sparkles className="h-3 w-3 mr-1.5" />
                  Open Membership Review Dashboard
                </Button>
              </Link>
            </div>
            <MembershipApplicationsPanel />
          </TabsContent>

          <TabsContent value="ateliers">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  House Collection
                </CardTitle>
                <CardDescription>
                  Curated luxury Ateliers — theme + decoration + cursor bundles available across the platform.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ATELIERS.map((a) => (
                    <div
                      key={a.id}
                      className={`relative ${a.swatch} border rounded-2xl p-5 min-h-[200px] flex flex-col justify-between`}
                    >
                      <div>
                        <p className="text-[10px] tracking-[0.3em] uppercase" style={{ color: a.accent }}>
                          {a.house}
                        </p>
                        <h4 className="font-display text-lg mt-1" style={{ color: a.mood === 'ivory' ? '#0d0d0d' : '#f5f3ee' }}>
                          {a.name}
                        </h4>
                        <p className="text-xs italic mt-2" style={{ color: a.mood === 'ivory' ? '#3a3a3a' : '#bdb6ab' }}>
                          "{a.tagline}"
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t" style={{ borderColor: `${a.accent}22` }}>
                        <span className="text-[9px] tracking-widest uppercase" style={{ color: a.accent }}>
                          {a.tier.replace('_', ' ')} · {a.mood}
                        </span>
                        <span className="text-[9px] tracking-widest uppercase opacity-70" style={{ color: a.accent }}>
                          {a.theme}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-6 text-center">
                  {ATELIERS.length} Ateliers in the collection · Edit <code className="text-foreground">src/data/ateliers.ts</code> to curate.
                </p>
              </CardContent>
            </Card>
          </TabsContent>


          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Signups Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Daily Signups (Last 14 Days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <AreaChart data={dailySignups}>
                      <defs>
                        <linearGradient id="colorSignups" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis fontSize={12} tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area 
                        type="monotone" 
                        dataKey="signups" 
                        stroke="hsl(var(--primary))" 
                        fillOpacity={1} 
                        fill="url(#colorSignups)" 
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Tier Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gem className="h-5 w-5" />
                    User Tier Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(['free', 'premium', 'premium_plus', 'owner'] as UserTier[]).map(tier => {
                      const count = users.filter(u => u.tier === tier).length;
                      const percentage = users.length > 0 ? (count / users.length) * 100 : 0;
                      return (
                        <div key={tier} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              {getTierIcon(tier)}
                              <span className="capitalize">{tier.replace('_', ' ')}</span>
                            </div>
                            <span className="text-muted-foreground">{count} ({percentage.toFixed(1)}%)</span>
                          </div>
                          <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className={`h-full transition-all ${
                                tier === 'owner' ? 'bg-amber-500' :
                                tier === 'premium_plus' ? 'bg-amber-400' :
                                tier === 'premium' ? 'bg-pink-500' :
                                'bg-muted-foreground'
                              }`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Moderator Actions */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Recent Moderator Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {recentActions.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No moderator actions yet</p>
                  ) : (
                    <div className="space-y-3">
                      {recentActions.map(action => (
                        <div key={action.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="capitalize">{action.action_type}</Badge>
                            <span className="text-sm text-muted-foreground">{action.reason || 'No reason provided'}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(action.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage user tiers and badges</CardDescription>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="pl-9 w-64"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Username</TableHead>
                      <TableHead>Tier</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((userProfile) => (
                      <TableRow key={userProfile.id}>
                        <TableCell className="font-medium">{userProfile.display_name}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {userProfile.username ? `@${userProfile.username}` : '-'}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getTierIcon(userProfile.tier)}
                            <span className="capitalize">{userProfile.tier.replace('_', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(userProfile.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleUserSelect(userProfile)}>
                              <Award className="h-4 w-4 mr-1" />
                              Badges
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => { setSelectedUser(userProfile); setNewTier(userProfile.tier); setTierDialogOpen(true); }}>
                              <Shield className="h-4 w-4 mr-1" />
                              Tier
                            </Button>
                            <ModeratorActions 
                              profileId={userProfile.id} 
                              profileName={userProfile.display_name}
                              onActionComplete={fetchModeratorActions}
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roles Tab */}
          <TabsContent value="roles">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Role Management</CardTitle>
                    <CardDescription>Assign moderator and platform roles</CardDescription>
                  </div>
                  <Button onClick={() => { setSelectedRoleUser(null); setRoleDialogOpen(true); }}>
                    <Plus className="h-4 w-4 mr-2" />
                    Assign Role
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {userRoles.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No roles assigned yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Assigned</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userRoles.map((role) => {
                        const roleUser = getUserFromRole(role.user_id);
                        return (
                          <TableRow key={role.id}>
                            <TableCell className="font-medium">
                              {roleUser?.display_name || 'Unknown User'}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className={
                                role.role === 'owner' ? 'border-amber-400 text-amber-400' :
                                role.role === 'platform_moderator' ? 'border-purple-400 text-purple-400' :
                                'border-blue-400 text-blue-400'
                              }>
                                <ShieldCheck className="h-3 w-3 mr-1" />
                                {role.role.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(role.assigned_at).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Button 
                                size="sm" 
                                variant="destructive" 
                                onClick={() => handleRemoveRole(role.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Report Management</CardTitle>
                <CardDescription>Review and resolve user reports</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reported User</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Reporter</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">
                          {report.profiles?.display_name || 'Unknown'}
                          {report.profiles?.username && (
                            <span className="text-muted-foreground text-sm ml-1">
                              @{report.profiles.username}
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="capitalize">{report.reason.replace('_', ' ')}</TableCell>
                        <TableCell className="text-muted-foreground">{report.reporter_email}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(report.status)}
                            <span className="capitalize">{report.status}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(report.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline" onClick={() => handleReportSelect(report)}>
                            Review
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Badges Tab */}
          <TabsContent value="badges">
            <Card>
              <CardHeader>
                <CardTitle>Badge Management</CardTitle>
                <CardDescription>All available badges in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {allBadges.map((badge) => (
                    <div
                      key={badge.id}
                      className="p-4 rounded-lg border border-border bg-card text-center"
                    >
                      <div 
                        className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-2"
                        style={{ backgroundColor: `${badge.color}20` }}
                      >
                        <Award className="h-6 w-6" style={{ color: badge.color }} />
                      </div>
                      <p className="font-medium text-sm">{badge.display_name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{badge.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Copyright Management Tab */}
          <TabsContent value="copyright">
            <CopyrightManagement />
          </TabsContent>

          {/* Artist Management Tab */}
          <TabsContent value="artists">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Music className="h-5 w-5 text-primary" />
                  VoidSounds Artist Management
                </CardTitle>
                <CardDescription>
                  Manage artists, set subscription prices, and track earnings. Revenue is split 50-50 between artists and Élanor Caelure.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ArtistManagement />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Artist Applications Tab */}
          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-primary" />
                  Artist Applications
                </CardTitle>
                <CardDescription>
                  Review and approve artist applications from users who want to upload music to VoidSounds.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ArtistApplications />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Discount Codes Tab */}
          <TabsContent value="discounts">
            <Card>
              <CardContent className="pt-6">
                <DiscountCodesManager />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Legal Pages Tab */}
          <TabsContent value="legal">
            <Card>
              <CardContent className="pt-6">
                <LegalPagesEditor />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <NotificationSender />
          </TabsContent>
        </Tabs>
      </main>

      {/* Badge Management Dialog */}
      <Dialog open={badgeDialogOpen} onOpenChange={setBadgeDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Manage Badges - {selectedUser?.display_name}</DialogTitle>
            <DialogDescription>Award or remove badges for this user</DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Current Badges */}
            <div>
              <Label className="mb-2 block">Current Badges</Label>
              <div className="flex flex-wrap gap-2">
                {userBadges.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No badges assigned</p>
                ) : (
                  userBadges.map((pb) => (
                    <Badge 
                      key={pb.id}
                      variant="secondary" 
                      className="gap-1 pr-1"
                      style={{ borderColor: pb.badges.color }}
                    >
                      {pb.badges.display_name}
                      <button
                        onClick={() => handleRemoveBadge(pb.badge_id)}
                        className="ml-1 hover:bg-destructive/20 rounded p-0.5"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))
                )}
              </div>
            </div>

            {/* Add Badge */}
            <div className="flex gap-2">
              <Select value={selectedBadgeToAdd} onValueChange={setSelectedBadgeToAdd}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select badge to award" />
                </SelectTrigger>
                <SelectContent>
                  {allBadges
                    .filter(b => !userBadges.some(ub => ub.badge_id === b.id))
                    .map((badge) => (
                      <SelectItem key={badge.id} value={badge.id}>
                        {badge.display_name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <Button onClick={handleAddBadge} disabled={!selectedBadgeToAdd}>
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Tier Change Dialog */}
      <Dialog open={tierDialogOpen} onOpenChange={setTierDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Tier - {selectedUser?.display_name}</DialogTitle>
            <DialogDescription>
              Changing tier will automatically assign or remove tier badges
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Select New Tier</Label>
              <Select value={newTier} onValueChange={(v) => setNewTier(v as UserTier)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="premium_plus">Premium Plus</SelectItem>
                  <SelectItem value="owner">Owner</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setTierDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleTierChange}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Report Review Dialog */}
      <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Report</DialogTitle>
            <DialogDescription>
              Report against {selectedReport?.profiles?.display_name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Reason</Label>
              <p className="text-foreground capitalize">{selectedReport?.reason.replace('_', ' ')}</p>
            </div>
            
            {selectedReport?.description && (
              <div>
                <Label>Description</Label>
                <p className="text-muted-foreground">{selectedReport.description}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={reportStatus} onValueChange={setReportStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Resolution Notes</Label>
              <Textarea
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                placeholder="Add notes about the resolution..."
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setReportDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleReportUpdate}>Update Report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Role Assignment Dialog */}
      <Dialog open={roleDialogOpen} onOpenChange={setRoleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Role</DialogTitle>
            <DialogDescription>
              Assign a moderator role to a user
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Select User</Label>
              <Select 
                value={selectedRoleUser?.user_id || ''} 
                onValueChange={(v) => setSelectedRoleUser(users.find(u => u.user_id === v) || null)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a user" />
                </SelectTrigger>
                <SelectContent>
                  {users.map((u) => (
                    <SelectItem key={u.user_id} value={u.user_id}>
                      {u.display_name} {u.username && `(@${u.username})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Select Role</Label>
              <Select value={selectedRole} onValueChange={(v) => setSelectedRole(v as AppRole)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="platform_moderator">Platform Moderator</SelectItem>
                  <SelectItem value="owner">Owner</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setRoleDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAssignRole} disabled={!selectedRoleUser || !selectedRole}>
              Assign Role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OwnerDashboard;
