import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Shield, Ban, Eye, AlertTriangle, MessageSquare, Loader2 } from 'lucide-react';

interface ModeratorActionsProps {
  profileId: string;
  profileName: string;
  onActionComplete?: () => void;
}

const actionTypes = [
  { value: 'warn', label: 'Send Warning', icon: AlertTriangle, color: 'text-yellow-500' },
  { value: 'suspend', label: 'Suspend Page', icon: Ban, color: 'text-red-500' },
  { value: 'unsuspend', label: 'Unsuspend Page', icon: Eye, color: 'text-green-500' },
  { value: 'note', label: 'Add Note', icon: MessageSquare, color: 'text-blue-500' },
];

const ModeratorActions = ({ profileId, profileName, onActionComplete }: ModeratorActionsProps) => {
  const { user } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<string>('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    if (!user || !actionType) return;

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

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAction} disabled={!actionType || loading}>
              {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Confirm Action
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ModeratorActions;
