import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import VoidLogo from '@/components/VoidLogo';
import { 
  Music, 
  Search, 
  Loader2, 
  ArrowLeft,
  Crown,
  User,
  Check,
  Lock,
  Play,
  Pause,
  ExternalLink,
  CreditCard,
  Smartphone,
  BadgeCheck
} from 'lucide-react';

interface Artist {
  id: string;
  artist_name: string;
  bio: string | null;
  avatar_url: string | null;
  subscription_price: number;
  currency: string;
  is_verified: boolean;
  is_active: boolean;
  total_subscribers: number;
  total_earnings: number;
  user_id: string | null;
}

interface MusicTrack {
  id: string;
  name: string;
  artist: string | null;
  artist_id: string | null;
  url: string;
  genre: string | null;
  is_public: boolean;
}

interface Subscription {
  id: string;
  artist_id: string;
  status: string;
  expires_at: string;
}

const VoidSounds = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [isUserArtist, setIsUserArtist] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    fetchData();
    if (user) checkArtistStatus();
  }, [user]);

  const checkArtistStatus = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .eq('role', 'artist');
    if (data && data.length > 0) setIsUserArtist(true);
    // Also check linked artist
    const { data: profile } = await supabase
      .from('profiles')
      .select('linked_artist_id')
      .eq('user_id', user.id)
      .single();
    if (profile?.linked_artist_id) setIsUserArtist(true);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch active artists
      const { data: artistsData, error: artistsError } = await supabase
        .from('artists')
        .select('*, user_id')
        .eq('is_active', true)
        .order('total_subscribers', { ascending: false });

      if (artistsError) throw artistsError;
      setArtists(artistsData || []);

      // Fetch all public tracks
      const { data: tracksData, error: tracksError } = await supabase
        .from('music_library')
        .select('*')
        .eq('is_public', true)
        .order('created_at', { ascending: false });

      if (tracksError) throw tracksError;
      setTracks(tracksData || []);

      // Fetch user's subscriptions
      if (user) {
        const { data: subsData } = await supabase
          .from('artist_subscriptions')
          .select('*')
          .eq('user_id', user.id)
          .eq('status', 'active');

        if (subsData) {
          setSubscriptions(subsData);
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const isOwnArtist = (artistId: string) => {
    if (!user) return false;
    const artist = artists.find(a => a.id === artistId);
    return artist?.user_id === user.id;
  };

  const isSubscribed = (artistId: string) => {
    // Artists don't need to subscribe to themselves
    if (isOwnArtist(artistId)) return true;
    return subscriptions.some(s => s.artist_id === artistId && s.status === 'active');
  };

  const getArtistTracks = (artistId: string) => {
    return tracks.filter(t => t.artist_id === artistId);
  };

  const formatPrice = (price: number, currency: string) => {
    if (currency === 'INR') {
      return `₹${price.toLocaleString('en-IN')}`;
    }
    return `${currency} ${price}`;
  };

  const handleSubscribe = (artist: Artist) => {
    if (!user) {
      navigate('/auth');
      return;
    }
    setSelectedArtist(artist);
    setShowSubscribeModal(true);
  };

  const confirmSubscription = async (paymentMethod: string) => {
    if (!selectedArtist || !user) return;
    
    setSubscribing(true);
    try {
      // Get user's profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (!profileData) throw new Error('Profile not found');

      // Create subscription
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);

      const { error: subError } = await supabase
        .from('artist_subscriptions')
        .insert({
          user_id: user.id,
          profile_id: profileData.id,
          artist_id: selectedArtist.id,
          amount_paid: selectedArtist.subscription_price,
          currency: selectedArtist.currency,
          payment_reference: `${paymentMethod}_${Date.now()}`,
          expires_at: expiresAt.toISOString(),
          status: 'active'
        });

      if (subError) throw subError;

      // Create earnings record (50-50 split)
      const platformFee = selectedArtist.subscription_price * 0.5;
      const artistShare = selectedArtist.subscription_price * 0.5;

      await supabase
        .from('artist_earnings')
        .insert({
          artist_id: selectedArtist.id,
          gross_amount: selectedArtist.subscription_price,
          platform_fee: platformFee,
          artist_share: artistShare,
          currency: selectedArtist.currency,
          status: 'pending'
        });

      // Update artist subscriber count
      await supabase
        .from('artists')
        .update({ 
          total_subscribers: selectedArtist.total_subscribers + 1,
          total_earnings: selectedArtist.total_earnings + selectedArtist.subscription_price
        })
        .eq('id', selectedArtist.id);

      toast({ 
        title: 'Subscription Active!', 
        description: `You can now use ${selectedArtist.artist_name}'s tracks on your profile.` 
      });
      
      setShowSubscribeModal(false);
      setSelectedArtist(null);
      fetchData(); // Refresh data
    } catch (error) {
      console.error('Error creating subscription:', error);
      toast({ title: 'Subscription failed', variant: 'destructive' });
    } finally {
      setSubscribing(false);
    }
  };

  const isTrackFree = (track: MusicTrack) => {
    return !track.artist_id || (track as any).is_free;
  };

  const togglePlay = (track: MusicTrack) => {
    const artist = artists.find(a => a.id === track.artist_id);
    if (track.artist_id && !isSubscribed(track.artist_id) && !isTrackFree(track)) {
      toast({
        title: 'Subscription Required',
        description: `Subscribe to ${artist?.artist_name || 'this artist'} to listen`,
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

  // Filter artists by search
  const filteredArtists = artists.filter(artist =>
    artist.artist_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    artist.bio?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen void-pattern">
      <audio ref={audioRef} onEnded={() => setPlayingTrackId(null)} />
      
      <header className="sticky top-0 z-50 glass-card border-b border-border/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <VoidLogo />
          </div>
          <h1 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
            <Music className="h-5 w-5 text-primary" />
            VoidSounds
          </h1>
          <div className="flex items-center gap-2">
            {user && isUserArtist && (
              <Button variant="outline" size="sm" onClick={() => navigate('/artist-dashboard')} className="gap-2">
                <Music className="h-4 w-4" />
                Artist Dashboard
              </Button>
            )}
            {user && (
              <Button variant="outline" size="sm" onClick={() => navigate('/admin')}>
                My Profile
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="glass-card p-6 mb-8 text-center">
          <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Crown className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            Discover Artists
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Subscribe to your favorite artists to use their tracks on your VoidLinks profile. 
            50% of each subscription goes directly to the artist.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search artists..."
            className="pl-12 py-6 text-lg bg-secondary"
          />
        </div>

        {/* Artists Grid */}
        {filteredArtists.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <User className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No artists found</p>
            <p className="text-sm">Check back later for new artists</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredArtists.map((artist) => {
              const artistTracks = getArtistTracks(artist.id);
              const subscribed = isSubscribed(artist.id);
              
              return (
                <div
                  key={artist.id}
                  className="glass-card p-6 hover:border-primary/50 transition-colors"
                >
                  {/* Artist Header */}
                  <div className="flex items-start gap-4 mb-4">
                    {artist.avatar_url ? (
                      <img 
                        src={artist.avatar_url} 
                        alt={artist.artist_name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                        <User className="h-8 w-8 text-primary" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg text-foreground truncate">
                          {artist.artist_name}
                        </h3>
                        {artist.is_verified && (
                          <BadgeCheck className="h-5 w-5 text-primary shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {artist.bio || 'No bio available'}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span>{artist.total_subscribers} subscribers</span>
                        <span>•</span>
                        <span>{artistTracks.length} tracks</span>
                      </div>
                    </div>
                  </div>

                  {/* Tracks Preview */}
                  {artistTracks.length > 0 && (
                    <div className="space-y-2 mb-4">
                      <p className="text-sm font-medium text-foreground">Tracks</p>
                      <div className="space-y-1 max-h-32 overflow-y-auto">
                        {artistTracks.slice(0, 4).map((track) => (
                          <div 
                            key={track.id}
                            className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50"
                          >
                            <button
                              onClick={() => togglePlay(track)}
                              className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                                subscribed 
                                  ? 'bg-primary/20 hover:bg-primary/30' 
                                  : 'bg-muted cursor-not-allowed'
                              }`}
                            >
                              {!subscribed ? (
                                <Lock className="h-3 w-3 text-muted-foreground" />
                              ) : playingTrackId === track.id ? (
                                <Pause className="h-3 w-3 text-primary" />
                              ) : (
                                <Play className="h-3 w-3 text-primary ml-0.5" />
                              )}
                            </button>
                            <span className="text-sm text-foreground truncate flex-1">
                              {track.name}
                            </span>
                            {track.genre && (
                              <Badge variant="outline" className="text-[10px]">
                                {track.genre}
                              </Badge>
                            )}
                          </div>
                        ))}
                        {artistTracks.length > 4 && (
                          <p className="text-xs text-muted-foreground text-center py-1">
                            +{artistTracks.length - 4} more tracks
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Subscribe Button */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div>
                      <p className="text-2xl font-bold text-foreground">
                        {formatPrice(artist.subscription_price, artist.currency)}
                      </p>
                      <p className="text-xs text-muted-foreground">per month</p>
                    </div>
                    {isOwnArtist(artist.id) ? (
                      <Badge className="bg-primary/20 text-primary border-primary/30 py-2 px-4">
                        <Music className="h-4 w-4 mr-1" />
                        Your Profile
                      </Badge>
                    ) : subscribed ? (
                      <Badge className="bg-primary/20 text-primary border-primary/30 py-2 px-4">
                        <Check className="h-4 w-4 mr-1" />
                        Subscribed
                      </Badge>
                    ) : (
                      <Button onClick={() => handleSubscribe(artist)} className="gap-2">
                        <Crown className="h-4 w-4" />
                        Subscribe
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Subscription Modal */}
      <Dialog open={showSubscribeModal} onOpenChange={setShowSubscribeModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-primary" />
              Subscribe to {selectedArtist?.artist_name}
            </DialogTitle>
            <DialogDescription>
              Get access to all tracks by {selectedArtist?.artist_name} for your VoidLinks profile.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Price Summary */}
            <div className="bg-secondary/50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-foreground">
                {selectedArtist && formatPrice(selectedArtist.subscription_price, selectedArtist.currency)}
              </p>
              <p className="text-sm text-muted-foreground">per month • 50% goes to artist</p>
            </div>

            {/* Payment Methods */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Choose payment method</p>
              
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-14"
                onClick={() => confirmSubscription('upi')}
                disabled={subscribing}
              >
                <Smartphone className="h-5 w-5 text-green-500" />
                <div className="text-left">
                  <p className="font-medium">UPI Payment</p>
                  <p className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                </div>
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-14"
                onClick={() => confirmSubscription('card')}
                disabled={subscribing}
              >
                <CreditCard className="h-5 w-5 text-blue-500" />
                <div className="text-left">
                  <p className="font-medium">Card Payment</p>
                  <p className="text-xs text-muted-foreground">Credit/Debit Card</p>
                </div>
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-14"
                onClick={() => confirmSubscription('razorpay')}
                disabled={subscribing}
              >
                <ExternalLink className="h-5 w-5 text-purple-500" />
                <div className="text-left">
                  <p className="font-medium">Razorpay</p>
                  <p className="text-xs text-muted-foreground">All payment methods</p>
                </div>
              </Button>
            </div>

            {subscribing && (
              <div className="flex items-center justify-center gap-2 text-primary">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">Processing subscription...</span>
              </div>
            )}

            <div className="bg-muted/50 rounded-lg p-3 text-xs text-muted-foreground">
              <p>⚠️ By subscribing, you agree to the monthly recurring charge. Cancel anytime from your profile settings.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VoidSounds;
