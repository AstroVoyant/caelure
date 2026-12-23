import { useState, useEffect } from 'react';
import { Link } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { Swords, Timer, TrendingUp, TrendingDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface BattleWithProfiles {
  id: string;
  profile_a_id: string;
  profile_b_id: string;
  votes_a: number;
  votes_b: number;
  status: string;
  ends_at: string;
  profile_a?: { display_name: string; username: string | null; avatar_url: string | null };
  profile_b?: { display_name: string; username: string | null; avatar_url: string | null };
}

interface ActiveBattlesProps {
  profileId: string;
}

const ActiveBattles = ({ profileId }: ActiveBattlesProps) => {
  const [battles, setBattles] = useState<BattleWithProfiles[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBattles = async () => {
      try {
        const { data, error } = await supabase
          .from('profile_battles')
          .select('*')
          .eq('status', 'active')
          .or(`profile_a_id.eq.${profileId},profile_b_id.eq.${profileId}`)
          .order('created_at', { ascending: false })
          .limit(3);

        if (error) throw error;

        // Fetch profile names for battles
        const enriched = await Promise.all(
          (data || []).map(async (battle) => {
            const [{ data: a }, { data: b }] = await Promise.all([
              supabase.from('profiles').select('display_name, username, avatar_url').eq('id', battle.profile_a_id).single(),
              supabase.from('profiles').select('display_name, username, avatar_url').eq('id', battle.profile_b_id).single(),
            ]);
            return { ...battle, profile_a: a, profile_b: b } as BattleWithProfiles;
          })
        );

        setBattles(enriched);
      } catch (error) {
        console.error('Error fetching battles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBattles();
  }, [profileId]);

  if (loading || battles.length === 0) return null;

  const getTimeRemaining = (endsAt: string) => {
    const diff = new Date(endsAt).getTime() - Date.now();
    if (diff <= 0) return 'Ending soon';
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${mins}m left`;
    return `${mins}m left`;
  };

  return (
    <div className="mt-6 animate-fade-in">
      <div className="flex items-center gap-2 mb-3">
        <Swords className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-foreground text-sm">Active Battles</h3>
      </div>
      <div className="space-y-2">
        {battles.map((battle) => {
          const isA = battle.profile_a_id === profileId;
          const myVotes = isA ? battle.votes_a : battle.votes_b;
          const theirVotes = isA ? battle.votes_b : battle.votes_a;
          const opponent = isA ? battle.profile_b : battle.profile_a;
          const isWinning = myVotes > theirVotes;

          return (
            <Link key={battle.id} to="/battles">
              <div className="glass-card p-3 flex items-center justify-between hover:bg-primary/10 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {isWinning ? (
                      <TrendingUp className="h-3.5 w-3.5 text-green-400" />
                    ) : myVotes < theirVotes ? (
                      <TrendingDown className="h-3.5 w-3.5 text-destructive" />
                    ) : null}
                    <span className="text-sm font-medium text-foreground">
                      vs {opponent?.display_name || 'Unknown'}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    {myVotes} - {theirVotes}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Timer className="h-3 w-3" />
                  {getTimeRemaining(battle.ends_at)}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      <Link to="/battles">
        <Button variant="ghost" size="sm" className="w-full mt-2 text-muted-foreground text-xs">
          View All Battles
        </Button>
      </Link>
    </div>
  );
};

export default ActiveBattles;
