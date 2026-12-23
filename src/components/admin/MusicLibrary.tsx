import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Music, Play, Pause, Check, Upload, Trash2, Loader2, Search } from 'lucide-react';
import { useMediaUpload } from '@/hooks/useMediaUpload';

interface MusicTrack {
  id: string;
  name: string;
  artist: string | null;
  url: string;
  duration_seconds: number | null;
  genre: string | null;
  is_public: boolean;
  uploaded_by: string | null;
  created_at: string;
}

interface MusicLibraryProps {
  onSelectTrack: (url: string) => void;
  currentTrackUrl?: string;
}

const MusicLibrary = ({ onSelectTrack, currentTrackUrl }: MusicLibraryProps) => {
  const { user } = useAuth();
  const { uploadFile, uploading } = useMediaUpload();
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [myTracks, setMyTracks] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'library' | 'my'>('library');
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Upload form state
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadName, setUploadName] = useState('');
  const [uploadArtist, setUploadArtist] = useState('');
  const [uploadGenre, setUploadGenre] = useState('');
  const [uploadFile_, setUploadFile] = useState<File | null>(null);

  useEffect(() => {
    fetchTracks();
  }, [user]);

  const fetchTracks = async () => {
    setLoading(true);
    try {
      // Fetch public tracks
      const { data: publicTracks, error: publicError } = await supabase
        .from('music_library')
        .select('*')
        .eq('is_public', true)
        .order('created_at', { ascending: false });

      if (publicError) throw publicError;
      setTracks(publicTracks as MusicTrack[]);

      // Fetch user's own tracks
      if (user) {
        const { data: userTracks, error: userError } = await supabase
          .from('music_library')
          .select('*')
          .eq('uploaded_by', user.id)
          .order('created_at', { ascending: false });

        if (!userError) {
          setMyTracks(userTracks as MusicTrack[]);
        }
      }
    } catch (error) {
      console.error('Error fetching music library:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (!uploadFile_ || !uploadName.trim()) {
      toast({ title: 'Please select a file and enter a name', variant: 'destructive' });
      return;
    }

    const url = await uploadFile(uploadFile_, 'music');
    if (!url) return;

    try {
      const { error } = await supabase
        .from('music_library')
        .insert({
          ...(user?.id ? { uploaded_by: user.id } : {}),
          name: uploadName,
          artist: uploadArtist || null,
          url,
          genre: uploadGenre || null,
          is_public: true,
        });

      if (error) throw error;

      toast({ title: 'Track uploaded to library!' });
      setShowUploadForm(false);
      setUploadName('');
      setUploadArtist('');
      setUploadGenre('');
      setUploadFile(null);
      fetchTracks();
    } catch (error) {
      console.error('Error adding to library:', error);
      toast({ title: 'Failed to add track to library', variant: 'destructive' });
    }
  };

  const handleDelete = async (trackId: string) => {
    try {
      const { error } = await supabase
        .from('music_library')
        .delete()
        .eq('id', trackId);

      if (error) throw error;

      setMyTracks(myTracks.filter(t => t.id !== trackId));
      setTracks(tracks.filter(t => t.id !== trackId));
      toast({ title: 'Track removed from library' });
    } catch (error) {
      console.error('Error deleting track:', error);
      toast({ title: 'Failed to delete track', variant: 'destructive' });
    }
  };

  const togglePlay = (track: MusicTrack) => {
    if (playingTrackId === track.id) {
      audioRef.current?.pause();
      setPlayingTrackId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = track.url;
        audioRef.current.play();
        setPlayingTrackId(track.id);
      }
    }
  };

  const filteredTracks = (activeTab === 'library' ? tracks : myTracks).filter(track =>
    track.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.genre?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <audio ref={audioRef} onEnded={() => setPlayingTrackId(null)} />
      
      {/* Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === 'library' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('library')}
        >
          <Music className="h-4 w-4 mr-2" />
          Browse Library
        </Button>
        <Button
          variant={activeTab === 'my' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('my')}
        >
          My Uploads
        </Button>
      </div>

      {/* Search and Upload */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tracks..."
            className="pl-9 bg-secondary"
          />
        </div>
        <Button onClick={() => setShowUploadForm(!showUploadForm)} variant="secondary">
          <Upload className="h-4 w-4 mr-2" />
          Upload
        </Button>
      </div>

      {/* Upload Form */}
      {showUploadForm && (
        <div className="glass-card p-4 space-y-4">
          <h4 className="font-semibold text-foreground">Upload to Library</h4>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Track Name *</Label>
              <Input
                value={uploadName}
                onChange={(e) => setUploadName(e.target.value)}
                placeholder="My Track"
                className="bg-secondary"
              />
            </div>
            <div className="space-y-2">
              <Label>Artist</Label>
              <Input
                value={uploadArtist}
                onChange={(e) => setUploadArtist(e.target.value)}
                placeholder="Artist name"
                className="bg-secondary"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Genre</Label>
            <Input
              value={uploadGenre}
              onChange={(e) => setUploadGenre(e.target.value)}
              placeholder="e.g., Lo-fi, Electronic, Jazz"
              className="bg-secondary"
            />
          </div>
          
          <div className="space-y-2">
            <Label>Audio File *</Label>
            <Input
              type="file"
              accept="audio/*"
              onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
              className="bg-secondary"
            />
          </div>
          
          <div className="flex gap-2">
            <Button onClick={handleUpload} disabled={uploading} className="bg-primary text-primary-foreground">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Upload to Library
            </Button>
            <Button variant="ghost" onClick={() => setShowUploadForm(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Track List */}
      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filteredTracks.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>{activeTab === 'library' ? 'No tracks in library yet' : 'You haven\'t uploaded any tracks'}</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {filteredTracks.map((track) => (
            <div
              key={track.id}
              className={`flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors ${
                currentTrackUrl === track.url ? 'ring-2 ring-primary' : ''
              }`}
            >
              <button
                onClick={() => togglePlay(track)}
                className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors shrink-0"
              >
                {playingTrackId === track.id ? (
                  <Pause className="h-4 w-4 text-primary" />
                ) : (
                  <Play className="h-4 w-4 text-primary ml-0.5" />
                )}
              </button>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{track.name}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {track.artist || 'Unknown Artist'}
                  {track.genre && ` • ${track.genre}`}
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant={currentTrackUrl === track.url ? 'default' : 'secondary'}
                  onClick={() => onSelectTrack(track.url)}
                >
                  {currentTrackUrl === track.url ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    'Select'
                  )}
                </Button>
                
                {user && track.uploaded_by === user.id && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(track.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MusicLibrary;
