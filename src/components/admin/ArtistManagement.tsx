import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Music, 
  Plus, 
  Edit2, 
  Trash2, 
  Loader2, 
  Users,
  IndianRupee,
  CheckCircle,
  XCircle,
  Search,
  TrendingUp
} from 'lucide-react';
import { useMediaUpload } from '@/hooks/useMediaUpload';

interface Artist {
  id: string;
  user_id: string | null;
  profile_id: string | null;
  artist_name: string;
  bio: string | null;
  avatar_url: string | null;
  subscription_price: number;
  currency: string;
  is_verified: boolean;
  is_active: boolean;
  total_subscribers: number;
  total_earnings: number;
  created_at: string;
}

const ArtistManagement = () => {
  const { uploadFile, uploading } = useMediaUpload();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [users, setUsers] = useState<{id: string; email: string; display_name: string; username: string | null}[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);
  const [saving, setSaving] = useState(false);

  // Form state
  const [artistName, setArtistName] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [subscriptionPrice, setSubscriptionPrice] = useState('99');
  const [currency, setCurrency] = useState('INR');
  const [isVerified, setIsVerified] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [linkedUserId, setLinkedUserId] = useState<string | null>(null);

  useEffect(() => {
    fetchArtists();
    fetchUsers();
  }, []);

  const fetchArtists = async () => {
    try {
      const { data, error } = await supabase
        .from('artists')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setArtists(data as Artist[]);
    } catch (error) {
      console.error('Error fetching artists:', error);
      toast({ title: 'Failed to load artists', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('user_id, display_name, username')
        .order('display_name');

      if (error) throw error;
      setUsers((data || []).map(p => ({
        id: p.user_id,
        email: '',
        display_name: p.display_name,
        username: p.username
      })));
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const resetForm = () => {
    setArtistName('');
    setBio('');
    setAvatarUrl(null);
    setSubscriptionPrice('99');
    setCurrency('INR');
    setIsVerified(false);
    setIsActive(true);
    setLinkedUserId(null);
    setEditingArtist(null);
  };

  const openDialog = (artist?: Artist) => {
    if (artist) {
      setEditingArtist(artist);
      setArtistName(artist.artist_name);
      setBio(artist.bio || '');
      setAvatarUrl(artist.avatar_url);
      setSubscriptionPrice(artist.subscription_price.toString());
      setCurrency(artist.currency);
      setIsVerified(artist.is_verified);
      setIsActive(artist.is_active);
      setLinkedUserId(artist.user_id);
    } else {
      resetForm();
    }
    setDialogOpen(true);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadFile(file, 'avatars');
    if (url) {
      setAvatarUrl(url);
    }
  };

  const handleSubmit = async () => {
    if (!artistName.trim()) {
      toast({ title: 'Please enter an artist name', variant: 'destructive' });
      return;
    }

    setSaving(true);
    try {
      const artistData = {
        artist_name: artistName.trim(),
        bio: bio.trim() || null,
        avatar_url: avatarUrl,
        subscription_price: parseFloat(subscriptionPrice) || 99,
        currency,
        is_verified: isVerified,
        is_active: isActive,
        user_id: linkedUserId,
      };

      if (editingArtist) {
        const { error } = await supabase
          .from('artists')
          .update(artistData)
          .eq('id', editingArtist.id);

        if (error) throw error;
        toast({ title: 'Artist updated!' });
        
        // If user is linked, also give them the artist role
        if (linkedUserId) {
          await ensureArtistRole(linkedUserId);
        }
      } else {
        const { data: newArtist, error } = await supabase
          .from('artists')
          .insert(artistData)
          .select('id')
          .single();

        if (error) throw error;
        toast({ title: 'Artist added!' });
        
        // If user is linked, give them the artist role and link the artist
        if (linkedUserId && newArtist) {
          await ensureArtistRole(linkedUserId);
          // Update profile with linked artist
          await supabase
            .from('profiles')
            .update({ linked_artist_id: newArtist.id })
            .eq('user_id', linkedUserId);
        }
      }

      setDialogOpen(false);
      resetForm();
      fetchArtists();
    } catch (error) {
      console.error('Error saving artist:', error);
      toast({ title: 'Failed to save artist', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const ensureArtistRole = async (userId: string) => {
    try {
      // Check if user already has artist role
      const { data: existingRole } = await supabase
        .from('user_roles')
        .select('id')
        .eq('user_id', userId)
        .eq('role', 'artist')
        .single();

      if (!existingRole) {
        // Add artist role
        await supabase
          .from('user_roles')
          .insert({
            user_id: userId,
            role: 'artist'
          });
      }
    } catch (error) {
      console.error('Error ensuring artist role:', error);
    }
  };

  const handleDelete = async (artistId: string) => {
    if (!confirm('Are you sure you want to delete this artist? All their songs will be unassigned.')) return;

    try {
      const { error } = await supabase
        .from('artists')
        .delete()
        .eq('id', artistId);

      if (error) throw error;
      toast({ title: 'Artist deleted' });
      fetchArtists();
    } catch (error) {
      console.error('Error deleting artist:', error);
      toast({ title: 'Failed to delete artist', variant: 'destructive' });
    }
  };

  const toggleActive = async (artist: Artist) => {
    try {
      const { error } = await supabase
        .from('artists')
        .update({ is_active: !artist.is_active })
        .eq('id', artist.id);

      if (error) throw error;
      fetchArtists();
    } catch (error) {
      console.error('Error updating artist:', error);
    }
  };

  const toggleVerified = async (artist: Artist) => {
    try {
      const { error } = await supabase
        .from('artists')
        .update({ is_verified: !artist.is_verified })
        .eq('id', artist.id);

      if (error) throw error;
      fetchArtists();
    } catch (error) {
      console.error('Error updating artist:', error);
    }
  };

  const filteredArtists = artists.filter(artist =>
    artist.artist_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalRevenue = artists.reduce((sum, a) => sum + a.total_earnings, 0);
  const totalSubscribers = artists.reduce((sum, a) => sum + a.total_subscribers, 0);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Music className="h-4 w-4" />
            <span className="text-sm">Artists</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{artists.length}</p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Users className="h-4 w-4" />
            <span className="text-sm">Subscribers</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{totalSubscribers}</p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm">Revenue</span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search artists..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary"
          />
        </div>
        <Button onClick={() => openDialog()} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Artist
        </Button>
      </div>

      {/* Artists List */}
      {filteredArtists.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="font-medium">
            {artists.length === 0 ? 'No artists yet' : 'No matching artists'}
          </p>
          <p className="text-sm">
            {artists.length === 0 
              ? 'Add artists to Le Conservatoire to start earning' 
              : 'Try adjusting your search'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredArtists.map((artist) => (
            <div
              key={artist.id}
              className={`flex items-center gap-4 p-4 rounded-lg bg-secondary/50 border border-border/50 ${
                !artist.is_active ? 'opacity-60' : ''
              }`}
            >
              {/* Avatar */}
              {artist.avatar_url ? (
                <img 
                  src={artist.avatar_url} 
                  alt={artist.artist_name}
                  className="w-14 h-14 object-cover rounded-full"
                />
              ) : (
                <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center">
                  <Music className="h-6 w-6 text-primary" />
                </div>
              )}

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-foreground truncate">
                    {artist.artist_name}
                  </p>
                  {artist.is_verified && (
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                  {!artist.is_active && (
                    <Badge variant="secondary">Inactive</Badge>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1">
                    <IndianRupee className="h-3 w-3" />
                    {artist.subscription_price.toLocaleString('en-IN')}/mo
                  </span>
                  <span>{artist.total_subscribers} subscribers</span>
                  {artist.user_id && (
                    <Badge variant="outline" className="text-xs">
                      <Users className="h-3 w-3 mr-1" />
                      Linked User
                    </Badge>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleVerified(artist)}
                  title={artist.is_verified ? 'Remove verification' : 'Verify artist'}
                >
                  {artist.is_verified ? (
                    <CheckCircle className="h-4 w-4 text-blue-400" />
                  ) : (
                    <XCircle className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleActive(artist)}
                  title={artist.is_active ? 'Deactivate' : 'Activate'}
                >
                  {artist.is_active ? '🟢' : '🔴'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openDialog(artist)}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(artist.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Music className="h-5 w-5 text-primary" />
              {editingArtist ? 'Edit Artist' : 'Add Artist'}
            </DialogTitle>
            <DialogDescription>
              {editingArtist 
                ? 'Update artist details and subscription pricing'
                : 'Add a new artist to Le Conservatoire'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Artist Name *</Label>
              <Input
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                placeholder="e.g., Arijit Singh"
                className="bg-secondary"
              />
            </div>

            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Short bio about the artist..."
                className="bg-secondary resize-none"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Avatar</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                disabled={uploading}
                className="bg-secondary"
              />
              {avatarUrl && (
                <img 
                  src={avatarUrl} 
                  alt="Preview" 
                  className="w-16 h-16 object-cover rounded-full"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Subscription Price *</Label>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    value={subscriptionPrice}
                    onChange={(e) => setSubscriptionPrice(e.target.value)}
                    placeholder="99"
                    className="bg-secondary"
                    min="1"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Per</Label>
                <Input
                  value="Month"
                  disabled
                  className="bg-secondary"
                />
              </div>
            </div>

            {/* Link to User Account */}
            <div className="space-y-2">
              <Label>Link to User Account</Label>
              <select
                value={linkedUserId || ''}
                onChange={(e) => setLinkedUserId(e.target.value || null)}
                className="w-full bg-secondary border border-input rounded-md px-3 py-2 text-sm"
              >
                <option value="">No user linked (manual management)</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.display_name} {user.username ? `(@${user.username})` : ''}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">
                Linking a user will give them the Artist role and allow them to upload tracks
              </p>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <Label>Verified Artist</Label>
                <p className="text-xs text-muted-foreground">Show verified badge</p>
              </div>
              <Switch
                checked={isVerified}
                onCheckedChange={setIsVerified}
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <Label>Active</Label>
                <p className="text-xs text-muted-foreground">Available on Le Conservatoire</p>
              </div>
              <Switch
                checked={isActive}
                onCheckedChange={setIsActive}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button 
                onClick={handleSubmit} 
                disabled={saving || uploading}
                className="flex-1 gap-2"
              >
                {(saving || uploading) && <Loader2 className="h-4 w-4 animate-spin" />}
                {editingArtist ? 'Save Changes' : 'Add Artist'}
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => {
                  setDialogOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ArtistManagement;
