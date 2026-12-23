import { useEffect, useState } from 'react';
import { useNavigate, Link } from '@/lib/router-compat';
import { useAuth } from '@/contexts/AuthContext';
import { useModeratorRole } from '@/hooks/useModeratorRole';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import ModeratorActions from '@/components/admin/ModeratorActions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { LogOut, Shield, Search, Users, Flag, Clock, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface ProfileResult {
  id: string;
  user_id: string;
  username: string | null;
  display_name: string;
  tier: string;
  created_at: string;
}

interface ReportData {
  id: string;
  profile_id: string;
  reporter_email: string;
  reason: string;
  description: string | null;
  status: string;
  created_at: string;
  profiles: {
    username: string | null;
    display_name: string;
  } | null;
}

const ModeratorDashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { hasAnyModRole, isOwner, isModerator, isPlatformModerator, isAdmin, loading: roleLoading } = useModeratorRole();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<ProfileResult[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<ProfileResult | null>(null);
  const [reports, setReports] = useState<ReportData[]>([]);
  const [recentActions, setRecentActions] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  // Check if user has moderator-level access (moderator, platform_moderator, admin, or owner)
  const hasModerationAccess = hasAnyModRole || isOwner || isAdmin || isModerator || isPlatformModerator;

  useEffect(() => {
    if (!authLoading && !roleLoading) {
      if (!user) {
        navigate('/auth');
      } else if (!hasModerationAccess) {
        navigate('/admin');
        toast.error('Access denied. Moderator privileges required.');
      }
    }
  }, [user, authLoading, roleLoading, hasModerationAccess, navigate]);

  useEffect(() => {
    if (hasModerationAccess) {
      fetchReports();
      fetchRecentActions();
    }
  }, [hasModerationAccess]);

  const fetchReports = async () => {
    try {
      const { data, error } = await supabase
        .from('reports')
        .select(`
          *,
          profiles:profile_id (username, display_name)
        `)
        .eq('status', 'pending')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setReports(data as ReportData[] || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const fetchRecentActions = async () => {
    try {
      const { data, error } = await supabase
        .from('moderator_actions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setRecentActions(data || []);
    } catch (error) {
      console.error('Error fetching actions:', error);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setSearching(true);

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, user_id, username, display_name, tier, created_at')
        .or(`username.ilike.%${searchQuery}%,display_name.ilike.%${searchQuery}%`)
        .limit(10);

      if (error) throw error;
      setSearchResults(data as ProfileResult[] || []);
    } catch (error) {
      console.error('Error searching profiles:', error);
      toast.error('Search failed');
    } finally {
      setSearching(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (authLoading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Shield className="h-8 w-8 animate-pulse text-primary" />
      </div>
    );
  }

  if (!user || !hasModerationAccess) {
    return null;
  }

  const roleDisplay = isOwner ? 'Owner' : isAdmin ? 'Admin' : isPlatformModerator ? 'Platform Moderator' : 'Moderator';
  const roleColor = isOwner ? 'bg-amber-500' : isAdmin ? 'bg-red-500' : isPlatformModerator ? 'bg-purple-500' : 'bg-blue-500';

  return (
    <div className="min-h-screen void-pattern">
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <VoidLogo />
            <Badge className={`${roleColor} text-white`}>
              <Shield className="h-3 w-3 mr-1" />
              {roleDisplay}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/admin">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Admin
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
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">
          Moderator Dashboard
        </h1>

        <Tabs defaultValue="search" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="search" className="gap-2">
              <Search className="h-4 w-4" />
              Search
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <Flag className="h-4 w-4" />
              Reports
              {reports.length > 0 && (
                <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 justify-center">
                  {reports.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <Clock className="h-4 w-4" />
              History
            </TabsTrigger>
          </TabsList>

          {/* Search Tab */}
          <TabsContent value="search" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Search Users
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by username or display name..."
                    className="flex-1"
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  <Button onClick={handleSearch} disabled={searching}>
                    {searching ? 'Searching...' : 'Search'}
                  </Button>
                </div>

                {searchResults.length > 0 && (
                  <div className="space-y-2">
                    {searchResults.map((profile) => (
                      <button
                        key={profile.id}
                        onClick={() => setSelectedProfile(profile)}
                        className={`w-full p-3 rounded-lg border text-left transition-colors ${
                          selectedProfile?.id === profile.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{profile.display_name}</p>
                            <p className="text-sm text-muted-foreground">@{profile.username || 'no username'}</p>
                          </div>
                          <Badge variant="outline">{profile.tier}</Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {selectedProfile && (
              <ModeratorActions
                profileId={selectedProfile.id}
                profileName={selectedProfile.username || selectedProfile.display_name}
                profileUserId={selectedProfile.user_id}
                onActionComplete={() => {
                  fetchRecentActions();
                  toast.success('Action completed');
                }}
              />
            )}
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flag className="h-5 w-5" />
                  Pending Reports ({reports.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {reports.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No pending reports</p>
                ) : (
                  <div className="space-y-3">
                    {reports.map((report) => (
                      <div key={report.id} className="p-4 border border-border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium">
                              {report.profiles?.display_name || 'Unknown User'}
                              <span className="text-muted-foreground ml-2">
                                @{report.profiles?.username || 'N/A'}
                              </span>
                            </p>
                            <p className="text-sm text-destructive mt-1">{report.reason}</p>
                            {report.description && (
                              <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                            )}
                            <p className="text-xs text-muted-foreground mt-2">
                              Reported by: {report.reporter_email}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const profileData = {
                                id: report.profile_id,
                                user_id: '',
                                username: report.profiles?.username || null,
                                display_name: report.profiles?.display_name || 'Unknown',
                                tier: 'free',
                                created_at: '',
                              };
                              setSelectedProfile(profileData);
                            }}
                          >
                            Review
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Moderator Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recentActions.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No recent actions</p>
                ) : (
                  <div className="space-y-3">
                    {recentActions.map((action) => (
                      <div key={action.id} className="p-3 border border-border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <Badge variant="outline">{action.action_type}</Badge>
                            {action.reason && (
                              <p className="text-sm text-muted-foreground mt-1">{action.reason}</p>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {new Date(action.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ModeratorDashboard;
