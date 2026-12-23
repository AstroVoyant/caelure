import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Swords } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { toast } from 'sonner';

interface BattleChallenge {
  id: string;
  profile_a_id: string;
  votes_a: number;
  votes_b: number;
  ends_at: string;
  created_at: string;
  challenger_name?: string;
}

const BattleNotificationBell = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [challenges, setChallenges] = useState<BattleChallenge[]>([]);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [lastChecked, setLastChecked] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      const { data: prof } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', user.id)
        .single();
      if (prof) {
        setProfileId(prof.id);
        setLastChecked(localStorage.getItem(`battle_last_checked_${prof.id}`));
      }
    };

    fetchProfile();
  }, [user]);

  useEffect(() => {
    if (!profileId) return;

    const fetchChallenges = async () => {
      // Battles where this user is profile_b (challenged)
      const { data } = await supabase
        .from('profile_battles')
        .select('*')
        .eq('profile_b_id', profileId)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(10);

      if (!data) return;

      // Enrich with challenger names
      const enriched = await Promise.all(
        data.map(async (battle) => {
          const { data: challenger } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('id', battle.profile_a_id)
            .single();
          return { ...battle, challenger_name: challenger?.display_name } as BattleChallenge;
        })
      );

      setChallenges(enriched);
    };

    fetchChallenges();

    // Real-time subscription for new battles
    const channel = supabase
      .channel('battle-challenges')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'profile_battles',
          filter: `profile_b_id=eq.${profileId}`,
        },
        async (payload) => {
          const battle = payload.new as any;
          const { data: challenger } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('id', battle.profile_a_id)
            .single();

          const enrichedBattle = {
            ...battle,
            challenger_name: challenger?.display_name,
          } as BattleChallenge;

          setChallenges((prev) => [enrichedBattle, ...prev].slice(0, 10));
          toast.success(`⚔️ ${challenger?.display_name || 'Someone'} challenged you!`);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [profileId]);

  const newCount = lastChecked
    ? challenges.filter((c) => new Date(c.created_at) > new Date(lastChecked)).length
    : challenges.length;

  const markSeen = () => {
    if (!profileId) return;
    const now = new Date().toISOString();
    localStorage.setItem(`battle_last_checked_${profileId}`, now);
    setLastChecked(now);
  };

  return (
    <Popover onOpenChange={(open) => open && markSeen()}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative px-2">
          <Swords className="h-4 w-4" />
          {newCount > 0 && (
            <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
              {newCount > 9 ? '9+' : newCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="end">
        <div className="px-4 py-3 border-b border-border">
          <p className="font-semibold text-sm text-foreground">Battle Challenges</p>
        </div>
        <div className="max-h-64 overflow-y-auto">
          {challenges.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">
              No active challenges
            </p>
          ) : (
            challenges.map((c) => (
              <div
                key={c.id}
                className="px-4 py-3 border-b border-border/50 hover:bg-secondary/50 cursor-pointer"
                onClick={() => navigate('/battles')}
              >
                <p className="text-sm text-foreground">
                  ⚔️ <strong>{c.challenger_name || 'Someone'}</strong> challenged you!
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(c.created_at).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
        {challenges.length > 0 && (
          <div className="px-4 py-2 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs"
              onClick={() => navigate('/battles')}
            >
              View All Battles
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default BattleNotificationBell;
