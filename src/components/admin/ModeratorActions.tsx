import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Shield, Ban, Eye, AlertTriangle, MessageSquare, Loader2, ShieldAlert } from 'lucide-react';

interface ModeratorActionsProps {
  profileId: string;
  profileName: string;
  profileUserId?: string;
  onActionComplete?: () => void;
}

const actionTypes = [
  { value: 'warn', label: 'Send Warning', icon: AlertTriangle, color: 'text-yellow-500' },
  { value: 'suspend', label: 'Suspend Page', icon: Ban, color: 'text-red-500' },
  { value: 'unsuspend', label: 'Unsuspend Page', icon: Eye, color: 'text-green-500' },
  { value: 'note', label: 'Add Note', icon: MessageSquare, color: 'text-blue-500' },
];

const ModeratorActions = ({ profileId, profileName, profileUserId, onActionComplete }: ModeratorActionsProps) => {
  const { user } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<string>('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [isTargetOwner, setIsTargetOwner] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);

  useEffect(() => {
    if (profileUserId && dialogOpen) {
      checkIfTargetIsOwner();
    }
  }, [profileUserId, dialogOpen]);

  const checkIfTargetIsOwner = async () => {
    if (!profileUserId) return;
    
    setCheckingRole(true);
    try {
      // Check if target user has owner role
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', profileUserId);
      
      if (error) throw error;
      
      const roles = data?.map(r => r.role) || [];
      setIsTargetOwner(roles.includes('owner'));
    } catch (error) {
      console.error('Error checking target role:', error);
    } finally {
      setCheckingRole(false);
    }
  };

  const handleAction = async () => {
    if (!user || !actionType) return;

    // Double-check owner protection
    if (isTargetOwner) {
      toast({
        title: 'Action blocked',
        description: 'Cannot perform moderation actions on platform owners',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      // Log the moderator action
      const { error: actionError } = await supabase
        .from('moderator_actions')
        .insert({
          moderator_id: user.id,
          target_profile_id: profileId,
          action_type: actionType,
          reason,
          details: { timestamp: new Date().toISOString() },
        });

      if (actionError) throw actionError;

      // Perform the action if needed
      if (actionType === 'suspend') {
        // Mark profile as suspended by updating a field (you might want to add a 'suspended' column)
        await supabase
          .from('profiles')
          .update({ bio: '[SUSPENDED] ' + (await getProfileBio(profileId)) })
          .eq('id', profileId);
      } else if (actionType === 'unsuspend') {
        const bio = await getProfileBio(profileId);
        await supabase
          .from('profiles')
          .update({ bio: bio?.replace('[SUSPENDED] ', '') || '' })
          .eq('id', profileId);
      }

      toast({
        title: 'Action completed',
        description: `Successfully performed ${actionType} on ${profileName}`,
      });

      setDialogOpen(false);
      setActionType('');
      setReason('');
      onActionComplete?.();
    } catch (error) {
      console.error('Error performing action:', error);
      toast({
        title: 'Action failed',
        description: 'Could not complete the moderator action',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getProfileBio = async (id: string): Promise<string> => {
    const { data } = await supabase
      .from('profiles')
      .select('bio')
      .eq('id', id)
      .single();
    return data?.bio || '';
  };

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setDialogOpen(true)}
        className="gap-2"
      >
        <Shield className="h-4 w-4" />
        Moderate
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Moderator Actions</DialogTitle>
            <DialogDescription>
              Take action on {profileName}'s page
            </DialogDescription>
          </DialogHeader>

          {checkingRole ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : isTargetOwner ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <ShieldAlert className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Protected User</h3>
              <p className="text-muted-foreground">
                This user is a platform owner and cannot be moderated.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Action Type</Label>
                <Select value={actionType} onValueChange={setActionType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    {actionTypes.map((action) => (
                      <SelectItem key={action.value} value={action.value}>
                        <div className="flex items-center gap-2">
                          <action.icon className={`h-4 w-4 ${action.color}`} />
                          {action.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Reason / Notes</Label>
                <Textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Provide a reason for this action..."
                  rows={3}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            {!isTargetOwner && !checkingRole && (
              <Button onClick={handleAction} disabled={!actionType || loading}>
                {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Confirm Action
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ModeratorActions;
