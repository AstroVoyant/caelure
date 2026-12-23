import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/hooks/use-toast';
import VoidLogo from '@/components/VoidLogo';
import { 
  Music, 
  Upload, 
  Trash2, 
  Loader2, 
  Edit2,
  Play,
  Pause,
  ArrowLeft,
  Globe,
  Lock,
  Search,
  Filter,
  Shield,
  Link as LinkIcon
} from 'lucide-react';
import { useMediaUpload } from '@/hooks/useMediaUpload';

interface MusicTrack {
  id: string;
  name: string;
  artist: string | null;
  artist_id: string | null;
  genre: string | null;
  duration_seconds: number | null;
  url: string;
  is_public: boolean;
  is_free: boolean;
  uploaded_by: string | null;
  created_at: string;
}

const GENRES = [
  'All', 'Pop', 'Rock', 'Hip-Hop', 'R&B', 'Electronic', 'Classical', 
  'Jazz', 'Country', 'Indie', 'Folk', 'Metal', 'Bollywood', 'Devotional', 'Lofi', 'Ambient', 'Other'
];

const ArtistDashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { uploadFile, uploading } = useMediaUpload();
  
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTrack, setEditingTrack] = useState<MusicTrack | null>(null);
  const [isAdminOrOwner, setIsAdminOrOwner] = useState(false);
  const [isArtist, setIsArtist] = useState(false);
  const [linkedArtist, setLinkedArtist] = useState<{ id: string; artist_name: string; payment_link?: string | null } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [paymentLink, setPaymentLink] = useState('');
  const [savingPaymentLink, setSavingPaymentLink] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [isFree, setIsFree] = useState(false);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      checkAdminStatus();
    }
  }, [user]);

  useEffect(() => {
    return () => {
      if (audioElement) {
        audioElement.pause();
        audioElement.src = '';
      }
    };
  }, [audioElement]);

  const checkAdminStatus = async () => {
    if (!user) return;
    
    try {
      let adminOrOwner = false;
      let artistRole = false;
      let artistAccount: { id: string; artist_name: string; payment_link?: string | null } | null = null;

      const { data: profileData } = await supabase
        .from('profiles')
        .select('tier, linked_artist_id')
        .eq('user_id', user.id)
        .single();

      if (profileData?.tier === 'owner') {
        adminOrOwner = true;
      }

      const { data: roleData } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .in('role', ['owner', 'admin', 'artist']);

      if (roleData && roleData.length > 0) {
        const hasAdmin = roleData.some(r => r.role === 'owner' || r.role === 'admin');
        const hasArtistRole = roleData.some(r => r.role === 'artist');
        
        if (hasAdmin) adminOrOwner = true;
        if (hasArtistRole) {
          artistRole = true;
          
          const { data: artistData } = await supabase
            .from('artists')
            .select('id, artist_name, payment_link')
            .eq('user_id', user.id)
            .single();
          
          if (artistData) artistAccount = artistData;
        }
      }

      if (profileData?.linked_artist_id) {
        const { data: artistData } = await supabase
          .from('artists')
          .select('id, artist_name, payment_link')
          .eq('id', profileData.linked_artist_id)
          .single();
        
        if (artistData) artistAccount = artistData;
      }

      setIsAdminOrOwner(adminOrOwner);
      setIsArtist(artistRole);
      setLinkedArtist(artistAccount);
      if (artistAccount?.payment_link) setPaymentLink(artistAccount.payment_link);

      await fetchTracksWithRoles(adminOrOwner, artistRole, artistAccount);
    } catch (error) {
      console.error('Error checking admin status:', error);
      setLoading(false);
    }
  };

  const fetchTracksWithRoles = async (
    adminOrOwner: boolean, 
    artistRole: boolean, 
    artistAccount: { id: string; artist_name: string } | null
  ) => {
    if (!user) return;
    
    try {
      let query = supabase.from('music_library').select('*');
      
      if (!adminOrOwner && !artistRole && !artistAccount) {
        query = query.eq('uploaded_by', user.id);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      
      if (artistRole && artistAccount && !adminOrOwner) {
        setTracks((data as MusicTrack[]).filter(t => t.artist_id === artistAccount.id || t.uploaded_by === user.id));
      } else {
        setTracks(data as MusicTrack[]);
      }
    } catch (error) {
      console.error('Error fetching tracks:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTracks = () => fetchTracksWithRoles(isAdminOrOwner, isArtist, linkedArtist);

  const resetForm = () => {
    setName('');
    setArtist('');
    setGenre('');
    setIsPublic(true);
    setIsFree(false);
    setFileUrl(null);
    setEditingTrack(null);
  };

  const handleEdit = (track: MusicTrack) => {
    setEditingTrack(track);
    setName(track.name);
    setArtist(track.artist || '');
    setGenre(track.genre || '');
    setIsPublic(track.is_public);
    setIsFree(track.is_free || false);
    setFileUrl(track.url);
    setShowForm(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadFile(file, 'music');
    if (url) {
      setFileUrl(url);
      if (!name) {
        setName(file.name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const handleSubmit = async () => {
    if (!name.trim() || !fileUrl) {
      toast({ title: 'Please fill in required fields', variant: 'destructive' });
      return;
    }

    const trackData = {
      name: name.trim(),
      artist: linkedArtist ? linkedArtist.artist_name : (artist.trim() || null),
      artist_id: linkedArtist?.id || null,
      genre: genre || null,
      url: fileUrl,
      is_public: isPublic,
      is_free: isFree,
      uploaded_by: user?.id || null,
    };

    try {
      if (editingTrack) {
        const { error } = await supabase
          .from('music_library')
          .update(trackData)
          .eq('id', editingTrack.id);

        if (error) throw error;
        toast({ title: 'Track updated!' });
      } else {
        const { error } = await supabase
          .from('music_library')
          .insert(trackData);

        if (error) throw error;
        toast({ title: 'Track uploaded!' });
      }

      resetForm();
      setShowForm(false);
      fetchTracks();
    } catch (error) {
      console.error('Error saving track:', error);
      toast({ title: 'Failed to save track', variant: 'destructive' });
    }
  };

  const handleDelete = async (trackId: string) => {
    if (!confirm('Are you sure you want to delete this track?')) return;

    try {
      const { error } = await supabase
        .from('music_library')
        .delete()
        .eq('id', trackId);

      if (error) throw error;
      toast({ title: 'Track deleted' });
      fetchTracks();
    } catch (error) {
      console.error('Error deleting track:', error);
      toast({ title: 'Failed to delete track', variant: 'destructive' });
    }
  };

  const togglePublic = async (track: MusicTrack) => {
    try {
      const { error } = await supabase
        .from('music_library')
        .update({ is_public: !track.is_public })
        .eq('id', track.id);

      if (error) throw error;
      fetchTracks();
    } catch (error) {
      console.error('Error updating track:', error);
    }
  };

  const savePaymentLink = async () => {
    if (!linkedArtist) return;
    setSavingPaymentLink(true);
    try {
      const { error } = await supabase
        .from('artists')
        .update({ payment_link: paymentLink.trim() || null })
        .eq('id', linkedArtist.id);
      if (error) throw error;
      toast({ title: 'Payment link saved!' });
    } catch (error) {
      console.error('Error saving payment link:', error);
      toast({ title: 'Failed to save payment link', variant: 'destructive' });
    } finally {
      setSavingPaymentLink(false);
    }
  };

  const playPreview = (track: MusicTrack) => {
    if (playingTrackId === track.id) {
      audioElement?.pause();
      setPlayingTrackId(null);
      return;
    }

    if (audioElement) {
      audioElement.pause();
    }

    const audio = new Audio(track.url);
    audio.play();
    audio.onended = () => setPlayingTrackId(null);
    setAudioElement(audio);
    setPlayingTrackId(track.id);
  };

  const filteredTracks = tracks.filter(track => {
    const matchesSearch = track.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (track.artist?.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGenre = selectedGenre === 'All' || track.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen void-pattern">
      <header className="sticky top-0 z-50 glass-card border-b border-border/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/admin')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <VoidLogo />
          </div>
          <div className="flex items-center gap-2">
            {linkedArtist && (
              <span className="text-sm text-primary bg-primary/10 px-2 py-1 rounded-full">
                {linkedArtist.artist_name}
              </span>
            )}
            <h1 className="text-lg font-display font-semibold text-foreground">
              {isAdminOrOwner ? 'Le Conservatoire Management' : 'Artist Dashboard'}
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Music className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground">
                  {isAdminOrOwner ? 'Le Conservatoire' : 'My Tracks'}
                </h2>
                <p className="text-muted-foreground">
                  {isAdminOrOwner
                    ? 'Manage all tracks in the Le Conservatoire library' 
                    : linkedArtist
                    ? `Upload and manage tracks as ${linkedArtist.artist_name}`
                    : 'Upload and manage your music tracks'}
                </p>
              </div>
            </div>
            
            {!showForm && (isAdminOrOwner || isArtist || linkedArtist) && (
              <Button onClick={() => setShowForm(true)} className="gap-2">
                <Upload className="h-4 w-4" />
                Upload Track
              </Button>
            )}
          </div>
        </div>

        {/* Payment Link Settings for Artists */}
        {linkedArtist && (
          <div className="glass-card p-6 mb-6">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <LinkIcon className="h-4 w-4 text-primary" />
              Payment Link
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Set your payment link (UPI, Razorpay, PayPal etc.) where subscribers will pay you directly.
            </p>
            <div className="flex gap-2">
              <Input
                value={paymentLink}
                onChange={(e) => setPaymentLink(e.target.value)}
                placeholder="https://razorpay.me/yourname or upi://pay?pa=your@upi"
                className="bg-secondary flex-1"
              />
              <Button onClick={savePaymentLink} disabled={savingPaymentLink}>
                {savingPaymentLink ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
              </Button>
            </div>
          </div>
        )}

        {/* Access Denied Message */}
        {!isAdminOrOwner && !isArtist && !linkedArtist && !loading && (
          <div className="glass-card p-8 text-center">
            <Shield className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Artist Access Required</h3>
            <p className="text-muted-foreground mb-4">
              To upload songs to Le Conservatoire, you need an artist account. 
              Apply to become an artist from the Le Conservatoire page.
            </p>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={() => navigate('/voidsounds')}>
                Apply on Le Conservatoire
              </Button>
              <Button variant="ghost" onClick={() => navigate('/admin')}>
                Back to Admin
              </Button>
            </div>
          </div>
        )}

        {/* Upload Form */}
        {showForm && (isAdminOrOwner || isArtist || linkedArtist) && (
          <div className="glass-card p-6 mb-6">
            <h3 className="font-semibold text-foreground mb-4">
              {editingTrack ? 'Edit Track' : 'Upload New Track'}
            </h3>

            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Track Name *</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="My Awesome Track"
                    className="bg-secondary"
                  />
                </div>

                {linkedArtist ? (
                  <div className="space-y-2">
                    <Label>Artist</Label>
                    <div className="bg-secondary/80 border border-input rounded-md px-3 py-2 text-foreground">
                      {linkedArtist.artist_name}
                    </div>
                    <p className="text-xs text-muted-foreground">Track will be published under your artist name</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label>Artist Name</Label>
                    <Input
                      value={artist}
                      onChange={(e) => setArtist(e.target.value)}
                      placeholder="Artist or Band Name"
                      className="bg-secondary"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label>Genre</Label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full bg-secondary border border-input rounded-md px-3 py-2"
                >
                  <option value="">Select Genre</option>
                  {GENRES.filter(g => g !== 'All').map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Audio File *</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <Input
                    type="file"
                    accept="audio/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="hidden"
                    id="track-upload"
                  />
                  <Label 
                    htmlFor="track-upload" 
                    className="cursor-pointer flex flex-col items-center gap-3"
                  >
                    {uploading ? (
                      <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    ) : (
                      <Upload className="h-10 w-10 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium text-foreground">
                        {uploading ? 'Uploading...' : fileUrl ? 'File uploaded ✓' : 'Click to upload'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        MP3, WAV, OGG up to 10MB
                      </p>
                    </div>
                  </Label>
                </div>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <Label>Make Public</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow other users to use this track
                  </p>
                </div>
                <Switch
                  checked={isPublic}
                  onCheckedChange={setIsPublic}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <Label>Free Track</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow anyone to use this track without subscribing
                  </p>
                </div>
                <Switch
                  checked={isFree}
                  onCheckedChange={setIsFree}
                />
              </div>

              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-2">⚠️ Content Rights Notice</p>
                <p>
                  Only upload music you have the rights to distribute. Uploading content 
                  without proper rights may result in account suspension under the IT Act, 2000.
                </p>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleSubmit} disabled={uploading} className="gap-2">
                  {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingTrack ? 'Save Changes' : 'Upload Track'}
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter */}
        <div className="glass-card p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tracks..."
                className="pl-9 bg-secondary"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="bg-secondary border border-input rounded-md px-3 py-2"
              >
                {GENRES.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tracks List */}
        <div className="glass-card p-6">
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredTracks.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="font-medium">No tracks found</p>
              <p className="text-sm">
                {tracks.length === 0 
                  ? 'Upload your first track to get started' 
                  : 'Try adjusting your search or filter'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTracks.map((track) => (
                <div
                  key={track.id}
                  className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 border border-border/50 hover:bg-secondary/80 transition-colors"
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0"
                    onClick={() => playPreview(track)}
                  >
                    {playingTrackId === track.id ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5" />
                    )}
                  </Button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground truncate">{track.name}</p>
                      {track.is_free && (
                        <span className="text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-sm">Free</span>
                      )}
                      {track.is_public ? (
                        <Globe className="h-4 w-4 text-primary" />
                      ) : (
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {track.artist || 'Unknown Artist'}
                      {track.genre && <span className="ml-2">• {track.genre}</span>}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => togglePublic(track)}
                      title={track.is_public ? 'Make Private' : 'Make Public'}
                    >
                      {track.is_public ? (
                        <Globe className="h-4 w-4" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(track)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(track.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ArtistDashboard;
