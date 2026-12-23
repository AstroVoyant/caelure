import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { FileCheck, AlertTriangle, CheckCircle, XCircle, Loader2, Music, Trash2 } from 'lucide-react';

interface CopyrightConfirmation {
  id: string;
  user_id: string;
  profile_id: string;
  music_url: string;
  file_name: string | null;
  confirmed_at: string;
  user_agent: string | null;
}

interface CopyrightTakedown {
  id: string;
  report_id: string | null;
  music_url: string;
  profile_id: string;
  claimant_name: string;
  claimant_email: string;
  original_work_url: string | null;
  description: string | null;
  status: string;
  resolved_at: string | null;
  resolved_by: string | null;
  resolution_notes: string | null;
  created_at: string;
}

const CopyrightManagement = () => {
  const { user } = useAuth();
  const [confirmations, setConfirmations] = useState<CopyrightConfirmation[]>([]);
  const [takedowns, setTakedowns] = useState<CopyrightTakedown[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTakedown, setSelectedTakedown] = useState<CopyrightTakedown | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [newStatus, setNewStatus] = useState('pending');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [confirmationsRes, takedownsRes] = await Promise.all([
        supabase
          .from('copyright_confirmations')
          .select('*')
          .order('confirmed_at', { ascending: false }),
        supabase
          .from('copyright_takedowns')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      if (confirmationsRes.data) {
        setConfirmations(confirmationsRes.data as CopyrightConfirmation[]);
      }
      if (takedownsRes.data) {
        setTakedowns(takedownsRes.data as CopyrightTakedown[]);
      }
    } catch (error) {
      console.error('Error fetching copyright data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTakedownSelect = (takedown: CopyrightTakedown) => {
    setSelectedTakedown(takedown);
    setNewStatus(takedown.status);
    setResolutionNotes(takedown.resolution_notes || '');
    setDialogOpen(true);
  };

  const handleTakedownUpdate = async () => {
    if (!selectedTakedown || !user) return;

    setProcessing(true);
    try {
      const updates: Database['public']['Tables']['copyright_takedowns']['Update'] = {
        status: newStatus,
        resolution_notes: resolutionNotes,
      };

      if (newStatus === 'approved' || newStatus === 'rejected') {
        updates['resolved_at'] = new Date().toISOString();
        updates['resolved_by'] = user.id;
      }

      // If approved, remove the music from the profile
      if (newStatus === 'approved' && selectedTakedown.profile_id) {
        await supabase
          .from('profiles')
          .update({ music_url: null })
          .eq('id', selectedTakedown.profile_id);
      }

      const { error } = await supabase
        .from('copyright_takedowns')
        .update(updates)
        .eq('id', selectedTakedown.id);

      if (error) throw error;

      await fetchData();
      setDialogOpen(false);
      toast({ 
        title: 'Takedown updated', 
        description: newStatus === 'approved' 
          ? 'Music has been removed from the profile' 
          : 'Takedown request updated'
      });
    } catch (error) {
      console.error('Error updating takedown:', error);
      toast({ title: 'Failed to update takedown', variant: 'destructive' });
    } finally {
      setProcessing(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Content Removed</Badge>;
      case 'rejected':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Rejected</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="takedowns" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="takedowns" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Takedown Requests ({takedowns.filter(t => t.status === 'pending').length})
          </TabsTrigger>
          <TabsTrigger value="confirmations" className="gap-2">
            <FileCheck className="h-4 w-4" />
            Copyright Confirmations ({confirmations.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="takedowns" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Copyright Takedown Requests
              </CardTitle>
              <CardDescription>
                Review and process content takedown requests under the IT Act, 2000
              </CardDescription>
            </CardHeader>
            <CardContent>
              {takedowns.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No takedown requests</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Claimant</TableHead>
                      <TableHead>Music URL</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {takedowns.map((takedown) => (
                      <TableRow key={takedown.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{takedown.claimant_name}</p>
                            <p className="text-xs text-muted-foreground">{takedown.claimant_email}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-[200px] truncate text-xs text-muted-foreground">
                            {takedown.music_url}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(takedown.status)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(takedown.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleTakedownSelect(takedown)}
                          >
                            Review
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="confirmations" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="h-5 w-5 text-green-500" />
                Copyright Confirmations Log
              </CardTitle>
              <CardDescription>
                Records of users confirming they own the rights to uploaded music
              </CardDescription>
            </CardHeader>
            <CardContent>
              {confirmations.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No copyright confirmations recorded yet</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File Name</TableHead>
                      <TableHead>Music URL</TableHead>
                      <TableHead>User ID</TableHead>
                      <TableHead>Confirmed At</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {confirmations.map((confirmation) => (
                      <TableRow key={confirmation.id}>
                        <TableCell className="font-medium">
                          {confirmation.file_name || 'Unknown'}
                        </TableCell>
                        <TableCell>
                          <div className="max-w-[200px] truncate text-xs text-muted-foreground">
                            {confirmation.music_url}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground font-mono">
                          {confirmation.user_id.slice(0, 8)}...
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(confirmation.confirmed_at).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Takedown Review Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Takedown Request</DialogTitle>
            <DialogDescription>
              Review the copyright claim and take appropriate action
            </DialogDescription>
          </DialogHeader>

          {selectedTakedown && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Claimant</p>
                  <p className="font-medium">{selectedTakedown.claimant_name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedTakedown.claimant_email}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Music URL</p>
                <p className="text-xs font-mono bg-secondary p-2 rounded-sm break-all">
                  {selectedTakedown.music_url}
                </p>
              </div>

              {selectedTakedown.original_work_url && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Original Work URL</p>
                  <a 
                    href={selectedTakedown.original_work_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    {selectedTakedown.original_work_url}
                  </a>
                </div>
              )}

              {selectedTakedown.description && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Description</p>
                  <p className="text-sm bg-secondary p-2 rounded-sm">{selectedTakedown.description}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={newStatus} onValueChange={setNewStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending Review</SelectItem>
                    <SelectItem value="approved">
                      <span className="flex items-center gap-2">
                        <Trash2 className="h-4 w-4 text-red-500" />
                        Approve & Remove Content
                      </span>
                    </SelectItem>
                    <SelectItem value="rejected">
                      <span className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-green-500" />
                        Reject Claim
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Resolution Notes</Label>
                <Textarea
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  placeholder="Add notes about your decision..."
                  rows={3}
                />
              </div>

              {newStatus === 'approved' && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-sm text-red-400 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Approving will remove the music from the user's profile
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleTakedownUpdate} disabled={processing}>
              {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {newStatus === 'approved' ? 'Approve & Remove' : 'Update Status'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CopyrightManagement;
