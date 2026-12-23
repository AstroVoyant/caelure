import { useState, useEffect, useRef } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { Music, Play, Pause, Check, Loader2, Search, Lock, Crown, User, ExternalLink } from 'lucide-react';

interface Artist {
  id: string;
  artist_name: string;
  avatar_url: string | null;
  subscription_price: number;
  currency: string;
  is_verified: boolean;
  total_subscribers: number;
}

interface MusicTrack {
  id: string;
  name: string;
  artist: string | null;
  artist_id: string | null;
  url: string;
  duration_seconds: number | null;
  genre: string | null;
  is_public: boolean;
  is_free: boolean;
  uploaded_by: string | null;
  created_at: string;
}

interface MusicLibraryWithArtistsProps {
  onSelectTrack: (url: string) => void;
  currentTrackUrl?: string | undefined;
}

const MusicLibraryWithArtists = ({ onSelectTrack, currentTrackUrl }: MusicLibraryWithArtistsProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [subscribedArtistIds, setSubscribedArtistIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch active artists
      const { data: artistsData, error: artistsError } = await supabase
        .from('artists')
        .select('*')
        .eq('is_active', true)
        .order('total_subscribers', { ascending: false });

      if (artistsError) throw artistsError;
      setArtists(artistsData as Artist[]);

      // Fetch user's subscriptions
      if (user) {
        const { data: subsData } = await supabase
          .from('artist_subscriptions')
          .select('artist_id')
          .eq('user_id', user.id)
          .eq('status', 'active');

        if (subsData) {
          setSubscribedArtistIds(subsData.map(s => s.artist_id));
        }
      }

      // Fetch all public tracks
      const { data: tracksData, error: tracksError } = await supabase
        .from('music_library')
        .select('*')
        .eq('is_public', true)
        .order('created_at', { ascending: false });

      if (tracksError) throw tracksError;
      setTracks(tracksData as MusicTrack[]);
    } catch (error) {
      console.error('Error fetching music library:', error);
    } finally {
      setLoading(false);
    }
  };

  const isTrackLocked = (track: MusicTrack) => {
    // Free tracks are always unlocked
    if (track.is_free) return false;
    // If track has an artist_id, check subscription
    if (track.artist_id) {
      return !subscribedArtistIds.includes(track.artist_id);
    }
    // Tracks without artist are unlocked
    return false;
  };

  const togglePlay = (track: MusicTrack) => {
    if (isTrackLocked(track)) {
      const artist = artists.find(a => a.id === track.artist_id);
      toast({
        title: 'Subscription Required',
        description: `Subscribe to ${artist?.artist_name || 'this artist'} to use this track`,
        variant: 'destructive'
      });
      return;
    }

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

  const handleSelect = (track: MusicTrack) => {
    if (isTrackLocked(track)) {
      const artist = artists.find(a => a.id === track.artist_id);
      toast({
        title: 'Subscription Required',
        description: `Subscribe to ${artist?.artist_name || 'this artist'} to use this track`,
        variant: 'destructive'
      });
      return;
    }
    onSelectTrack(track.url);
    toast({ title: 'Track selected!' });
  };

  const formatPrice = (price: number, currency: string) => {
    if (currency === 'INR') {
      return `₹${price.toLocaleString('en-IN')}`;
    }
    return `${currency} ${price}`;
  };

  // Filter tracks
  const filteredTracks = tracks.filter(track => {
    const matchesSearch = track.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesArtist = !selectedArtist || track.artist_id === selectedArtist;
    return matchesSearch && matchesArtist;
  });

  // Get artist for a track
  const getArtistForTrack = (track: MusicTrack) => {
    return artists.find(a => a.id === track.artist_id);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <audio ref={audioRef} onEnded={() => setPlayingTrackId(null)} />
      
      {/* Browse Artists Banner */}
      <div className="bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-lg p-4 border border-primary/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Crown className="h-4 w-4 text-primary" />
              Discover & Subscribe to Artists
            </h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to artists to unlock their tracks for your profile
            </p>
          </div>
          <Button size="sm" onClick={() => navigate('/voidsounds')} className="gap-2">
            <ExternalLink className="h-4 w-4" />
            Browse Artists
          </Button>
        </div>
      </div>
      
      {/* Artists Section */}
      {artists.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Crown className="h-4 w-4 text-primary" />
            Featured Artists
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedArtist(null)}
              className={`flex-shrink-0 px-4 py-2 rounded-full transition-colors ${
                !selectedArtist 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-secondary hover:bg-secondary/80'
              }`}
            >
              All
            </button>
            {artists.map(artist => (
              <button
                key={artist.id}
                onClick={() => setSelectedArtist(artist.id)}
                className={`flex items-center gap-2 flex-shrink-0 px-4 py-2 rounded-full transition-colors ${
                  selectedArtist === artist.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
              >
                {artist.avatar_url ? (
                  <img 
                    src={artist.avatar_url} 
                    alt={artist.artist_name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span className="font-medium">{artist.artist_name}</span>
                {artist.is_verified && (
                  <Badge variant="secondary" className="text-xs">✓</Badge>
                )}
                {!subscribedArtistIds.includes(artist.id) && (
                  <Lock className="h-3 w-3 text-muted-foreground" />
                )}
              </button>
            ))}
          </div>

          {/* Selected Artist Info */}
          {selectedArtist && (
            <div className="bg-secondary/50 rounded-lg p-4 border border-border/50">
              {(() => {
                const artist = artists.find(a => a.id === selectedArtist);
                if (!artist) return null;
                const isSubscribed = subscribedArtistIds.includes(artist.id);
                
                return (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {artist.avatar_url ? (
                        <img 
                          src={artist.avatar_url} 
                          alt={artist.artist_name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                          <User className="h-6 w-6 text-primary" />
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-foreground flex items-center gap-2">
                          {artist.artist_name}
                          {artist.is_verified && (
                            <Badge variant="secondary" className="text-xs">Verified</Badge>
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {artist.total_subscribers} subscribers
                        </p>
                      </div>
                    </div>
                    {isSubscribed ? (
                      <Badge className="bg-primary/20 text-primary border-primary/30">
                        <Check className="h-3 w-3 mr-1" />
                        Subscribed
                      </Badge>
                    ) : (
                      <Button 
                        size="sm" 
                        className="gap-1"
                        onClick={() => navigate('/voidsounds')}
                      >
                        <Lock className="h-3 w-3" />
                        Subscribe {formatPrice(artist.subscription_price, artist.currency)}/mo
                      </Button>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tracks..."
          className="pl-9 bg-secondary"
        />
      </div>

      {/* Tracks List */}
      {filteredTracks.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Music className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No tracks found</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredTracks.map((track) => {
            const isLocked = isTrackLocked(track);
            const artist = getArtistForTrack(track);
            
            return (
              <div
                key={track.id}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  currentTrackUrl === track.url 
                    ? 'ring-2 ring-primary bg-primary/10' 
                    : 'bg-secondary/50 hover:bg-secondary'
                } ${isLocked ? 'opacity-75' : ''}`}
              >
                <button
                  onClick={() => togglePlay(track)}
                  className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isLocked 
                      ? 'bg-muted cursor-not-allowed' 
                      : 'bg-primary/20 hover:bg-primary/30'
                  }`}
                >
                  {isLocked ? (
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  ) : playingTrackId === track.id ? (
                    <Pause className="h-4 w-4 text-primary" />
                  ) : (
                    <Play className="h-4 w-4 text-primary ml-0.5" />
                  )}
                </button>
                
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{track.name}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {artist ? (
                      <span className="flex items-center gap-1 truncate">
                        {artist.avatar_url ? (
                          <img 
                            src={artist.avatar_url} 
                            alt={artist.artist_name}
                            className="w-4 h-4 rounded-full object-cover"
                          />
                        ) : (
                          <User className="w-3 h-3" />
                        )}
                        {artist.artist_name}
                        {artist.is_verified && (
                          <Badge variant="secondary" className="text-[10px] px-1">✓</Badge>
                        )}
                      </span>
                    ) : (
                      <span className="truncate">{track.artist || 'Unknown Artist'}</span>
                    )}
                    {track.genre && <span>• {track.genre}</span>}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {track.is_free && (
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                      Free
                    </Badge>
                  )}
                  {isLocked && artist && (
                    <Badge variant="outline" className="text-xs whitespace-nowrap">
                      {formatPrice(artist.subscription_price, artist.currency)}/mo
                    </Badge>
                  )}
                  <Button
                    size="sm"
                    variant={currentTrackUrl === track.url ? 'default' : 'secondary'}
                    onClick={() => handleSelect(track)}
                    disabled={isLocked}
                  >
                    {currentTrackUrl === track.url ? (
                      <Check className="h-4 w-4" />
                    ) : isLocked ? (
                      <Lock className="h-4 w-4" />
                    ) : (
                      'Select'
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Non-downloadable notice */}
      <div className="bg-muted/50 rounded-lg p-3 text-xs text-muted-foreground text-center">
        <p>🔒 Le Conservatoire tracks are for streaming only and cannot be downloaded</p>
      </div>
    </div>
  );
};

export default MusicLibraryWithArtists;
