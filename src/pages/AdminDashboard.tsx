import { useEffect, useState } from 'react';
import { useNavigate, Link } from '@/lib/router-compat';
import { useAuth } from '@/contexts/AuthContext';
import { useModeratorRole } from '@/hooks/useModeratorRole';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LogOut, Shield, Users, Settings, ArrowLeft, UserPlus, Trash2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import AtelierManager from '@/components/admin/AtelierManager';

interface UserRole {
  id: string;
  user_id: string;
  role: string;
  assigned_at: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { isOwner, isAdmin, loading: roleLoading } = useModeratorRole();
  
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [newUserId, setNewUserId] = useState('');
  const [newRole, setNewRole] = useState<string>('moderator');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalModerators: 0,
    totalAdmins: 0,
  });

  // Only owners and admins can access this dashboard
  const hasAdminAccess = isOwner || isAdmin;

  useEffect(() => {
    if (!authLoading && !roleLoading) {
      if (!user) {
        navigate('/auth');
      } else if (!hasAdminAccess) {
        navigate('/admin');
        toast.error('Access denied. Admin privileges required.');
      }
    }
  }, [user, authLoading, roleLoading, hasAdminAccess, navigate]);

  useEffect(() => {
    if (hasAdminAccess) {
      fetchUserRoles();
      fetchStats();
    }
  }, [hasAdminAccess]);

  const fetchUserRoles = async () => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .order('assigned_at', { ascending: false });

      if (error) throw error;
      setUserRoles(data || []);
    } catch (error) {
      console.error('Error fetching roles:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const { count: totalUsers } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });

      const { data: rolesData } = await supabase
        .from('user_roles')
        .select('role');

      const mods = rolesData?.filter(r => r.role === 'moderator' || r.role === 'platform_moderator').length || 0;
      const admins = rolesData?.filter(r => r.role === 'owner' || r.role === 'admin').length || 0;

      setStats({
        totalUsers: totalUsers || 0,
        totalModerators: mods,
        totalAdmins: admins,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleAddRole = async () => {
    if (!newUserId.trim()) {
      toast.error('Please enter a user ID');
      return;
    }

    try {
      const { error } = await supabase
        .from('user_roles')
        .insert([{
          user_id: newUserId,
          role: newRole as 'owner' | 'moderator' | 'platform_moderator' | 'admin',
          assigned_by: user?.id ?? null,
        }]);

      if (error) throw error;
      
      toast.success('Role assigned successfully');
      setNewUserId('');
      fetchUserRoles();
      fetchStats();
    } catch (error: any) {
      console.error('Error adding role:', error);
      toast.error(error.message || 'Failed to assign role');
    }
  };

  const handleRemoveRole = async (roleId: string) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('id', roleId);

      if (error) throw error;
      
      toast.success('Role removed');
      fetchUserRoles();
      fetchStats();
    } catch (error) {
      console.error('Error removing role:', error);
      toast.error('Failed to remove role');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (authLoading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Shield className="h-8 w-8 animate-pulse text-amber-400" />
      </div>
    );
  }

  if (!user || !hasAdminAccess) {
    return null;
  }

  return (
    <div className="min-h-screen void-pattern">
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <VoidLogo />
            <Badge className="bg-amber-500 text-black">
              <Settings className="h-3 w-3 mr-1" />
              Admin
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/owner">
              <Button variant="outline" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Owner Dashboard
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
          Admin Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold">{stats.totalUsers}</p>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-blue-400" />
                <div>
                  <p className="text-2xl font-bold">{stats.totalModerators}</p>
                  <p className="text-sm text-muted-foreground">Moderators</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Settings className="h-8 w-8 text-amber-400" />
                <div>
                  <p className="text-2xl font-bold">{stats.totalAdmins}</p>
                  <p className="text-sm text-muted-foreground">Admins/Owners</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Role Management */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              Assign Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                value={newUserId}
                onChange={(e) => setNewUserId(e.target.value)}
                placeholder="User ID (UUID)"
                className="flex-1"
              />
              <Select value={newRole} onValueChange={setNewRole}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="artist">Artist</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="platform_moderator">Platform Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="owner">Owner</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleAddRole} className="bg-primary text-primary-foreground">
                Assign
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Existing Roles */}
        <Card>
          <CardHeader>
            <CardTitle>Existing Roles</CardTitle>
          </CardHeader>
          <CardContent>
            {userRoles.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No roles assigned</p>
            ) : (
              <div className="space-y-2">
                {userRoles.map((role) => (
                  <div key={role.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <code className="text-sm text-muted-foreground">{role.user_id}</code>
                      <Badge className="ml-3" variant="outline">{role.role}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {new Date(role.assigned_at).toLocaleDateString()}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveRole(role.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Atelier Curation */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              House Collection — Atelier Curation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AtelierManager />
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminDashboard;
