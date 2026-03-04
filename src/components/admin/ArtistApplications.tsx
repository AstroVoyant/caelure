import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { Loader2, Check, X, Music, ExternalLink } from 'lucide-react';

interface Application {
  id: string;
  user_id: string;
  artist_name: string;
  bio: string | null;
  sample_url: string | null;
  payment_link: string | null;
  status: string;
  review_notes: string | null;
  created_at: string;
  reviewed_at: string | null;
}

const ArtistApplications = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const { data, error } = await supabase
        .from('artist_applications')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setApplications(data || []);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplication = async (app: Application, approved: boolean, notes?: string) => {
    if (!user) return;
    setProcessingId(app.id);
    
    try {
      // Update application status
      const { error: updateError } = await supabase
        .from('artist_applications')
        .update({
          status: approved ? 'approved' : 'rejected',
          reviewed_by: user.id,
          review_notes: notes || null,
          reviewed_at: new Date().toISOString(),
        })
        .eq('id', app.id);

      if (updateError) throw updateError;

      if (approved) {
        // Create artist record
        const { data: artistData, error: artistError } = await supabase
          .from('artists')
          .insert({
            user_id: app.user_id,
            artist_name: app.artist_name,
            bio: app.bio,
            payment_link: app.payment_link,
            is_active: true,
          })
          .select('id')
          .single();

        if (artistError) throw artistError;

        // Add artist role
        await supabase
          .from('user_roles')
          .insert({
            user_id: app.user_id,
            role: 'artist',
            assigned_by: user.id,
          });

        // Link artist to profile
        const { data: profileData } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', app.user_id)
          .single();

        if (profileData && artistData) {
          await supabase
            .from('profiles')
            .update({ linked_artist_id: artistData.id })
            .eq('id', profileData.id);
          
          await supabase
            .from('artists')
            .update({ profile_id: profileData.id })
            .eq('id', artistData.id);
        }

        toast({ title: `${app.artist_name} approved as artist!` });
      } else {
        toast({ title: `Application from ${app.artist_name} rejected` });
      }

      fetchApplications();
    } catch (error) {
      console.error('Error processing application:', error);
      toast({ title: 'Failed to process application', variant: 'destructive' });
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const pending = applications.filter(a => a.status === 'pending');
  const processed = applications.filter(a => a.status !== 'pending');

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-foreground">Artist Applications</h3>

      {pending.length === 0 && processed.length === 0 && (
        <p className="text-muted-foreground text-center py-8">No applications yet.</p>
      )}

      {pending.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-muted-foreground">Pending ({pending.length})</h4>
          {pending.map((app) => (
            <div key={app.id} className="glass-card p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <Music className="h-4 w-4 text-primary" />
                    {app.artist_name}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Applied {new Date(app.created_at).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant="outline">Pending</Badge>
              </div>
              {app.bio && <p className="text-sm text-muted-foreground">{app.bio}</p>}
              {app.sample_url && (
                <a href={app.sample_url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary flex items-center gap-1">
                  <ExternalLink className="h-3 w-3" /> Sample / Portfolio
                </a>
              )}
              {app.payment_link && (
                <p className="text-xs text-muted-foreground">Payment: {app.payment_link}</p>
              )}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleApplication(app, true)}
                  disabled={processingId === app.id}
                  className="gap-1"
                >
                  {processingId === app.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleApplication(app, false, 'Application does not meet requirements')}
                  disabled={processingId === app.id}
                  className="gap-1"
                >
                  <X className="h-3 w-3" /> Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {processed.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-muted-foreground">Processed ({processed.length})</h4>
          {processed.map((app) => (
            <div key={app.id} className="glass-card p-4 opacity-70">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">{app.artist_name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {app.reviewed_at && new Date(app.reviewed_at).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant={app.status === 'approved' ? 'default' : 'destructive'}>
                  {app.status}
                </Badge>
              </div>
              {app.review_notes && (
                <p className="text-sm text-muted-foreground mt-2">{app.review_notes}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ArtistApplications;
