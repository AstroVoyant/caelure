import { useState, useEffect } from 'react';
import { Link, useNavigate } from '@/lib/router-compat';
import Seo from '@/components/Seo';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import VoidLogo from '@/components/VoidLogo';
import { ArrowLeft, Music, Search, Users, CheckCircle, Loader2 } from 'lucide-react';

interface Artist {
  id: string;
  artist_name: string;
  bio: string | null;
  avatar_url: string | null;
  is_verified: boolean;
  total_subscribers: number;
  subscription_price: number;
  currency: string;
}

const Artists = () => {
  const navigate = useNavigate();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    const { data, error } = await supabase
      .from('artists')
      .select('id, artist_name, bio, avatar_url, is_verified, total_subscribers, subscription_price, currency')
      .eq('is_active', true)
      .order('total_subscribers', { ascending: false });

    if (!error && data) setArtists(data);
    setLoading(false);
  };

  const filtered = artists.filter(a =>
    a.artist_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Seo title="Artists Directory | Élanor Caelure" description="Explore verified artists and music creators on Élanor Caelure." path="/artists" />
    <div className="min-h-screen void-pattern">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <div className="flex items-center gap-2">
            <Music className="h-5 w-5 text-primary" />
            <h1 className="text-lg sm:text-xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Le Conservatoire — Artists
            </h1>
          </div>
          <VoidLogo />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-2">
            Discover Artists
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Browse all artists on Le Conservatoire and subscribe for exclusive music.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search artists..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Music className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No artists found.</p>
            <Link to="/voidsounds?apply=true">
              <Button className="mt-4" variant="outline">
                Apply as an Artist
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filtered.map((artist) => (
              <div
                key={artist.id}
                className="glass-card p-5 flex flex-col items-center text-center space-y-3 transition-all hover:border-primary/50"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-border bg-secondary">
                  {artist.avatar_url ? (
                    <img src={artist.avatar_url} alt={artist.artist_name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground">
                      {artist.artist_name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground flex items-center justify-center gap-1">
                    {artist.artist_name}
                    {artist.is_verified && <CheckCircle className="h-4 w-4 text-primary" />}
                  </h3>
                  {artist.bio && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{artist.bio}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {artist.total_subscribers} subs
                  </span>
                  <span>
                    {artist.currency === 'INR' ? '₹' : '$'}{artist.subscription_price}/mo
                  </span>
                </div>
                <Link to="/voidsounds" className="w-full">
                  <Button variant="outline" size="sm" className="w-full">
                    View on Le Conservatoire
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm mb-3">Want to share your music on Le Conservatoire?</p>
          <Link to="/voidsounds?apply=true">
            <Button variant="outline" className="gap-2">
              <Music className="h-4 w-4" />
              Apply as an Artist
            </Button>
          </Link>
        </div>
      </main>
    </div>
  </>
  );
};

export default Artists;
