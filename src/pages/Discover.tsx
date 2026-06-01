import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Seo from '@/components/Seo';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Search, Sparkles, Crown, Gem, ExternalLink, TrendingUp, Users } from 'lucide-react';

interface DiscoverProfile {
  id: string;
  display_name: string;
  username: string | null;
  avatar_url: string | null;
  bio: string | null;
  tier: string;
  theme: string;
  battle_wins: number | null;
  battle_rating: number | null;
}

const Discover = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [profiles, setProfiles] = useState<DiscoverProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'recent'>('rating');

  useEffect(() => {
    if (!authLoading && !user) navigate('/auth');
    else fetchProfiles();
  }, [user, authLoading]);

  const fetchProfiles = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('id, display_name, username, avatar_url, bio, tier, theme, battle_wins, battle_rating')
      .not('username', 'is', null)
      .eq('is_suspended', false)
      .order(sortBy === 'rating' ? 'battle_rating' : 'created_at', { ascending: false })
      .limit(50);
    setProfiles(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchProfiles();
  }, [sortBy]);

  const filtered = profiles.filter(p => {
    if (!search) return true;
    const q = search.toLowerCase();
    return p.display_name.toLowerCase().includes(q) || p.username?.toLowerCase().includes(q);
  });

  const tierIcon = (tier: string) => {
    switch (tier) {
      case 'owner': return <Crown className="h-3 w-3 text-amber-400" />;
      case 'premium_plus': return <Gem className="h-3 w-3 text-purple-400" />;
      case 'premium': return <TrendingUp className="h-3 w-3 text-blue-400" />;
      default: return null;
    }
  };

  if (authLoading || loading) {
    return (
      <>
        <Seo title="Discover Creators | Élanor Caelure" description="Browse trending creators, artists, and link-in-bio profiles on Élanor Caelure." path="/discover" />
        <div className="min-h-screen flex items-center justify-center void-pattern">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </>
    );
  }

  return (
    <>
      <Seo title="Discover Creators | Élanor Caelure" description="Browse trending creators, artists, and link-in-bio profiles on Élanor Caelure." path="/discover" />
    <div className="min-h-screen void-pattern pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            Discover
          </h1>
          <p className="text-sm text-muted-foreground">Browse profiles from the Élanor Caelure community</p>
        </div>

        {/* Search & Sort */}
        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="pl-10"
            />
          </div>
          <Button
            variant={sortBy === 'rating' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('rating')}
          >
            <Sparkles className="h-4 w-4 mr-1" /> Featured
          </Button>
          <Button
            variant={sortBy === 'recent' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('recent')}
          >
            New
          </Button>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((profile) => (
            <Link key={profile.id} to={`/${profile.username}`}>
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/30 transition-all group cursor-pointer">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-muted overflow-hidden flex-shrink-0">
                    {profile.avatar_url ? (
                      <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground text-lg font-bold">
                        {profile.display_name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-foreground truncate">{profile.display_name}</p>
                      {tierIcon(profile.tier)}
                    </div>
                    {profile.username && (
                      <p className="text-xs text-muted-foreground">@{profile.username}</p>
                    )}
                    {profile.bio && (
                      <p className="text-xs text-muted-foreground truncate mt-0.5">{profile.bio}</p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    {(profile.battle_rating ?? 0) > 0 && (
                      <div className="flex items-center gap-1 text-amber-400">
                        <Swords className="h-3 w-3" />
                        <span className="text-xs font-bold">{profile.battle_rating}</span>
                      </div>
                    )}
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors mt-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">No profiles found</p>
        )}
      </div>
    </div>
  </>
  );
};

export default Discover;
