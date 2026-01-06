import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useModeratorRole } from '@/hooks/useModeratorRole';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { 
  ArrowLeft, Users, AlertTriangle, Loader2, Search, 
  CheckCircle, XCircle, Clock, Shield, ShieldCheck,
  Trash2, Plus, Crown, User
} from 'lucide-react';
import ModeratorActions from '@/components/admin/ModeratorActions';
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

interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  assigned_at: string;
}

interface ModeratorAction {
  id: string;
  moderator_id: string;
  target_profile_id: string;
  action_type: string;
  reason: string | null;
  created_at: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, isOwner, loading: roleLoading, highestRoleLevel } = useModeratorRole();
  
  const [activeTab, setActiveTab] = useState('reports');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [recentActions, setRecentActions] = useState<ModeratorAction[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Role management
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [selectedRoleUser, setSelectedRoleUser] = useState<UserProfile | null>(null);
  const [selectedRole, setSelectedRole] = useState<AppRole | ''>('');

  const hasAccess = isAdmin || isOwner;

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!roleLoading && user) {
      if (hasAccess) {
        fetchData();
      } else {
        toast({ title: 'Access denied', description: 'Admin access required', variant: 'destructive' });
        navigate('/admin');
      }
    }
  }, [roleLoading, hasAccess, user]);

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([
      fetchUsers(),
      fetchReports(),
      fetchUserRoles(),
      fetchModeratorActions(),
    ]);
    setLoading(false);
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

  const fetchUserRoles = async () => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .order('assigned_at', { ascending: false });

      if (error) throw error;
      setUserRoles(data as UserRole[]);
    } catch (error) {
      console.error('Error fetching user roles:', error);
    }
  };

  const fetchModeratorActions = async () => {
    try {
      const { data, error } = await supabase
        .from('moderator_actions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setRecentActions(data as ModeratorAction[]);
    } catch (error) {
      console.error('Error fetching moderator actions:', error);
    }
  };

  const handleUpdateReportStatus = async (reportId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('reports')
        .update({ 
          status: newStatus,
          resolved_at: newStatus === 'resolved' ? new Date().toISOString() : null
        })
        .eq('id', reportId);

      if (error) throw error;
      toast({ title: 'Report updated successfully' });
      fetchReports();
    } catch (error) {
      console.error('Error updating report:', error);
      toast({ title: 'Failed to update report', variant: 'destructive' });
    }
  };

  // Admins can only assign moderator and platform_moderator roles
  const handleAssignRole = async () => {
    if (!selectedRoleUser || !selectedRole) return;

    // Admins cannot assign admin or owner roles
    if (!isOwner && (selectedRole === 'admin' || selectedRole === 'owner')) {
      toast({ title: 'Permission denied', description: 'Only owners can assign admin roles', variant: 'destructive' });
      return;
    }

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

  const handleRemoveRole = async (roleId: string, roleToRemove: AppRole) => {
    // Admins cannot remove admin or owner roles
    if (!isOwner && (roleToRemove === 'admin' || roleToRemove === 'owner')) {
      toast({ title: 'Permission denied', description: 'Only owners can remove admin roles', variant: 'destructive' });
      return;
    }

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-amber-500" />;
    }
  };

  const getRoleBadgeColor = (role: AppRole) => {
    switch (role) {
      case 'owner': return 'border-amber-400 text-amber-400';
      case 'admin': return 'border-purple-400 text-purple-400';
      case 'moderator': return 'border-blue-400 text-blue-400';
      case 'platform_moderator': return 'border-green-400 text-green-400';
      default: return '';
    }
  };

  const getUserFromRole = (userId: string) => {
    return users.find(u => u.user_id === userId);
  };

  const filteredUsers = users.filter(u => 
    u.display_name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.username?.toLowerCase().includes(userSearch.toLowerCase())
  );

  // Available roles for admin to assign (not admin or owner)
  const availableRoles: AppRole[] = isOwner 
    ? ['admin', 'moderator', 'platform_moderator'] 
    : ['moderator', 'platform_moderator'];

  if (authLoading || roleLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!hasAccess) return null;

  const pendingReports = reports.filter(r => r.status === 'pending').length;

  return (
    <div className="min-h-screen void-pattern flex flex-col">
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
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-purple-400 text-purple-400">
              <ShieldCheck className="h-3 w-3 mr-1" />
              Admin
            </Badge>
            {isOwner && (
              <Link to="/owner">
                <Button variant="outline" size="sm" className="border-amber-400/50 text-amber-400">
                  <Crown className="h-4 w-4 mr-1" />
                  Owner Dashboard
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground mb-8">Manage moderators and platform moderation</p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Reports</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-400" />
                {pendingReports}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Users</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-400" />
                {users.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Staff Members</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Shield className="h-5 w-5 text-purple-400" />
                {userRoles.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Recent Actions</CardDescription>
              <CardTitle className="text-2xl">{recentActions.length}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="reports" className="gap-2">
              <AlertTriangle className="h-4 w-4" />
              Reports
              {pendingReports > 0 && (
                <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                  {pendingReports}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="roles" className="gap-2">
              <ShieldCheck className="h-4 w-4" />
              Staff Roles
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="actions" className="gap-2">
              <Shield className="h-4 w-4" />
              Action Log
            </TabsTrigger>
          </TabsList>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>User Reports</CardTitle>
                <CardDescription>Review and resolve user reports</CardDescription>
              </CardHeader>
              <CardContent>
                {reports.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No reports yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reports.map((report) => (
                        <TableRow key={report.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{report.profiles?.display_name || 'Unknown'}</p>
                              <p className="text-xs text-muted-foreground">@{report.profiles?.username || 'N/A'}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="font-medium capitalize">{report.reason}</p>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(report.status)}
                              <span className="capitalize">{report.status}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(report.created_at).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              {report.status === 'pending' && (
                                <>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleUpdateReportStatus(report.id, 'resolved')}
                                    className="text-green-500 border-green-500/50"
                                  >
                                    <CheckCircle className="h-4 w-4" />
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleUpdateReportStatus(report.id, 'rejected')}
                                    className="text-red-500 border-red-500/50"
                                  >
                                    <XCircle className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                              <ModeratorActions
                                profileId={report.profile_id}
                                profileName={report.profiles?.display_name || 'Unknown'}
                                onActionComplete={fetchData}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Staff Roles Tab */}
          <TabsContent value="roles">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5" />
                  Staff Role Management
                </CardTitle>
                <CardDescription>
                  {isOwner 
                    ? 'Manage all staff roles including admins' 
                    : 'Manage moderator roles (admins can only be managed by owners)'}
                </CardDescription>
              </CardHeader>
              <CardContent>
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
                      const canRemove = isOwner || (role.role !== 'admin' && role.role !== 'owner');
                      
                      return (
                        <TableRow key={role.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">
                                {roleUser?.display_name || 'Unknown User'}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={getRoleBadgeColor(role.role)}>
                              {role.role === 'platform_moderator' ? 'Platform Mod' : role.role}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(role.assigned_at).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            {canRemove && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-red-500 hover:text-red-600"
                                onClick={() => handleRemoveRole(role.id, role.role)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                {userRoles.length === 0 && (
                  <p className="text-muted-foreground text-center py-8">No staff roles assigned yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Assign roles and moderate users</CardDescription>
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
                      <TableHead>Roles</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.slice(0, 50).map((profile) => {
                      const roles = userRoles.filter(r => r.user_id === profile.user_id);
                      
                      return (
                        <TableRow key={profile.id}>
                          <TableCell className="font-medium">{profile.display_name}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {profile.username ? `@${profile.username}` : 'Not set'}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1 flex-wrap">
                              {roles.map(r => (
                                <Badge key={r.id} variant="outline" className={getRoleBadgeColor(r.role)}>
                                  {r.role === 'platform_moderator' ? 'Platform Mod' : r.role}
                                </Badge>
                              ))}
                              {roles.length === 0 && (
                                <span className="text-muted-foreground text-sm">No roles</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedRoleUser(profile);
                                  setRoleDialogOpen(true);
                                }}
                              >
                                <Plus className="h-4 w-4 mr-1" />
                                Role
                              </Button>
                              <ModeratorActions
                                profileId={profile.id}
                                profileName={profile.display_name}
                                onActionComplete={fetchData}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Action Log Tab */}
          <TabsContent value="actions">
            <Card>
              <CardHeader>
                <CardTitle>Moderation Action Log</CardTitle>
                <CardDescription>History of all moderator actions</CardDescription>
              </CardHeader>
              <CardContent>
                {recentActions.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No actions recorded yet</p>
                ) : (
                  <div className="space-y-3">
                    {recentActions.map((action) => (
                      <div key={action.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/50">
                        <div className="flex items-center gap-4">
                          <Badge variant="outline" className="capitalize">{action.action_type}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {action.reason || 'No reason provided'}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(action.created_at).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Role Assignment Dialog */}
      <Dialog open={roleDialogOpen} onOpenChange={setRoleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Role</DialogTitle>
            <DialogDescription>
              Assign a role to {selectedRoleUser?.display_name}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select value={selectedRole} onValueChange={(val) => setSelectedRole(val as AppRole)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {availableRoles.map(role => (
                  <SelectItem key={role} value={role}>
                    {role === 'platform_moderator' ? 'Platform Moderator' : role.charAt(0).toUpperCase() + role.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRoleDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAssignRole} disabled={!selectedRole}>Assign Role</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer showDiscord={true} />
    </div>
  );
};

export default AdminDashboard;
