import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import Seo from '@/components/Seo';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Trophy, Crown, Sparkles, ArrowLeft, Timer, Users, Zap } from 'lucide-react';
import VoidLogo from '@/components/VoidLogo';

interface BattleProfile {
  id: string;
  display_name: string;
  username: string | null;
  avatar_url: string | null;
  theme: string;
  battle_wins: number | null;
  battle_rating: number | null;
}

interface Battle {
  id: string;
  profile_a: BattleProfile;
  profile_b: BattleProfile;
  votes_a: number;
  votes_b: number;
  ends_at: string;
  status: string;
}

const Battles = () => {
  const navigate = useNavigate();
  const [currentBattle, setCurrentBattle] = useState<Battle | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [votedFor, setVotedFor] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState('');
  const [leaderboard, setLeaderboard] = useState<BattleProfile[]>([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  useEffect(() => {
    // Finalize any ended battles first, then fetch
    supabase.rpc('finalize_ended_battles').then(() => {
      fetchRandomBattle();
      fetchLeaderboard();
    });
  }, []);

  useEffect(() => {
    if (!currentBattle) return;
    
    const interval = setInterval(() => {
      const now = new Date();
      const ends = new Date(currentBattle.ends_at);
      const diff = ends.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeLeft('Ended');
        return;
      }
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft(`${hours}h ${minutes}m left`);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentBattle]);

  const getVoterIdentifier = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) return user.id;
    
    // Generate fingerprint for anonymous users
    let fingerprint = localStorage.getItem('voter_fingerprint');
    if (!fingerprint) {
      fingerprint = crypto.randomUUID();
      localStorage.setItem('voter_fingerprint', fingerprint);
    }
    return `anon_${fingerprint}`;
  };

  const fetchRandomBattle = async () => {
    setLoading(true);
    try {
      // Get active battles
      const { data: battles, error } = await supabase
        .from('profile_battles')
        .select('*')
        .eq('status', 'active')
        .gte('ends_at', new Date().toISOString())
        .limit(10);

      if (error) throw error;

      if (!battles || battles.length === 0) {
        // Create a new random battle
        await createRandomBattle();
        return;
      }

      // Pick random battle
      const battle = battles[Math.floor(Math.random() * battles.length)];
      if (!battle) return;
      
      // Fetch profile details
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, display_name, username, avatar_url, theme, battle_wins, battle_rating')
        .in('id', [battle.profile_a_id, battle.profile_b_id]);

      if (profiles && profiles.length === 2) {
        const profileA = profiles.find(p => p.id === battle.profile_a_id);
        const profileB = profiles.find(p => p.id === battle.profile_b_id);
        if (!profileA || !profileB) return;

        setCurrentBattle({
          id: battle.id,
          profile_a: profileA,
          profile_b: profileB,
          votes_a: battle.votes_a,
          votes_b: battle.votes_b,
          ends_at: battle.ends_at,
          status: battle.status,
        });

        // Check if user already voted
        const voterId = await getVoterIdentifier();
        const { data: existingVote } = await supabase
          .from('battle_votes')
          .select('voted_for')
          .eq('battle_id', battle.id)
          .eq('voter_identifier', voterId)
          .single();

        if (existingVote) {
          setHasVoted(true);
          setVotedFor(existingVote.voted_for);
        }
      }
    } catch (error) {
      console.error('Error fetching battle:', error);
    } finally {
      setLoading(false);
    }
  };

  const createRandomBattle = async () => {
    try {
      // Get current user's profile first
      const { data: { user } } = await supabase.auth.getUser();
      let myProfile: BattleProfile | null = null;

      if (user) {
        const { data: mp } = await supabase
          .from('profiles')
          .select('id, display_name, username, avatar_url, theme, battle_wins, battle_rating')
          .eq('user_id', user.id)
          .single();
        if (mp) myProfile = mp;
      }

      // Get random profiles with usernames
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, display_name, username, avatar_url, theme, battle_wins, battle_rating')
        .not('username', 'is', null)
        .limit(50);

      if (!profiles || profiles.length < 2) {
        toast({ title: 'Not enough profiles for battles yet!', variant: 'destructive' });
        return;
      }

      let profileA: BattleProfile;
      let profileB: BattleProfile;

      if (myProfile && myProfile.username) {
        // Use current user's profile as one participant (required by RLS)
        profileA = myProfile;
        const others = profiles.filter(p => p.id !== myProfile!.id);
        if (others.length === 0) {
          toast({ title: 'Not enough profiles for battles yet!', variant: 'destructive' });
          return;
        }
        const otherProfile = others[Math.floor(Math.random() * others.length)];
        if (!otherProfile) return;
        profileB = otherProfile;
      } else {
        // Not logged in - just pick 2 random ones (will fail on insert due to RLS, but shows existing battles)
        const shuffled = profiles.sort(() => 0.5 - Math.random());
        const firstProfile = shuffled[0];
        const secondProfile = shuffled[1];
        if (!firstProfile || !secondProfile) return;
        profileA = firstProfile;
        profileB = secondProfile;
      }

      // Create battle
      const { data: battle, error } = await supabase
        .from('profile_battles')
        .insert({
          profile_a_id: profileA.id,
          profile_b_id: profileB.id,
        })
        .select()
        .single();

      if (error) throw error;
      if (!battle) throw new Error('The battle could not be created.');

      setCurrentBattle({
        id: battle.id,
        profile_a: profileA,
        profile_b: profileB,
        votes_a: 0,
        votes_b: 0,
        ends_at: battle.ends_at,
        status: 'active',
      });
      setHasVoted(false);
      setVotedFor(null);
    } catch (error) {
      console.error('Error creating battle:', error);
      toast({ title: 'Please log in to start a battle', variant: 'destructive' });
    }
  };

  const fetchLeaderboard = async () => {
    // First finalize ended battles
    await supabase.rpc('finalize_ended_battles');
    
    const { data } = await supabase
      .from('profiles')
      .select('id, display_name, username, avatar_url, theme, battle_wins, battle_rating')
      .not('username', 'is', null)
      .order('battle_rating', { ascending: false })
      .limit(20);

    if (data) {
      // Show all profiles that have participated (rating != 1000 default or wins > 0)
      const active = data.filter(p => (p.battle_wins ?? 0) > 0 || (p.battle_rating ?? 1000) !== 1000);
      setLeaderboard(active.length > 0 ? active : data.slice(0, 10));
    }
  };

  const vote = async (profileId: string) => {
    if (hasVoted || !currentBattle) return;
    
    setVoting(true);
    try {
      const voterId = await getVoterIdentifier();
      
      // Insert vote
      const { error: voteError } = await supabase
        .from('battle_votes')
        .insert({
          battle_id: currentBattle.id,
          voter_identifier: voterId,
          voted_for: profileId,
        });

      if (voteError) {
        if (voteError.code === '23505') {
          toast({ title: 'You already voted in this battle!', variant: 'destructive' });
          return;
        }
        throw voteError;
      }

      // Vote count is now updated automatically via database trigger
      const isProfileA = profileId === currentBattle.profile_a.id;

      setHasVoted(true);
      setVotedFor(profileId);
      setCurrentBattle({
        ...currentBattle,
        votes_a: isProfileA ? currentBattle.votes_a + 1 : currentBattle.votes_a,
        votes_b: !isProfileA ? currentBattle.votes_b + 1 : currentBattle.votes_b,
      });

      toast({ 
        title: '🎉 Vote recorded!', 
        description: 'Your voice matters in this epic battle!' 
      });
      fetchLeaderboard();
    } catch (error) {
      console.error('Error voting:', error);
      toast({ title: 'Failed to vote', variant: 'destructive' });
    } finally {
      setVoting(false);
    }
  };

  const skipBattle = () => {
    setHasVoted(false);
    setVotedFor(null);
    fetchRandomBattle();
  };

  const ProfileCard = ({ profile, votes, isLeft, isWinning }: { 
    profile: BattleProfile; 
    votes: number; 
    isLeft: boolean;
    isWinning: boolean;
  }) => {
    const totalVotes = (currentBattle?.votes_a || 0) + (currentBattle?.votes_b || 0);
    const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 50;
    const isVotedFor = votedFor === profile.id;

    return (
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={{ opacity: 1, x: 0 }}
        className={`relative flex-1 p-4 sm:p-6 rounded-2xl backdrop-blur-xl border-2 transition-all duration-300 ${
          isVotedFor 
            ? 'border-primary bg-primary/20 ring-4 ring-primary/30' 
            : isWinning 
              ? 'border-yellow-500/50 bg-yellow-500/10' 
              : 'border-border bg-card/50'
        }`}
      >
        {isWinning && hasVoted && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-3 left-1/2 -translate-x-1/2"
          >
            <Crown className="h-8 w-8 text-yellow-500 fill-yellow-500" />
          </motion.div>
        )}

        <div className="flex flex-col items-center space-y-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 ${
              isVotedFor ? 'border-primary' : 'border-border'
            }`}>
              {profile.avatar_url ? (
                <img 
                  src={profile.avatar_url} 
                  alt={profile.display_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold`}>
                  {profile.display_name.charAt(0)}
                </div>
              )}
            </div>
            {(profile.battle_wins ?? 0) > 0 && (
              <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">
                {profile.battle_wins ?? 0}W
              </div>
            )}
          </motion.div>

          <div className="text-center">
            <h3 className="text-xl font-bold text-foreground">{profile.display_name}</h3>
            {profile.username && (
              <p className="text-sm text-muted-foreground">@{profile.username}</p>
            )}
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="px-2 py-0.5 bg-secondary rounded-sm text-xs">{profile.theme}</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Zap className="h-3 w-3" />
                {profile.battle_rating}
              </span>
            </div>
          </div>

          {hasVoted && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <div className="flex justify-between text-sm mb-1">
                <span>{votes} votes</span>
                <span className="font-bold">{percentage}%</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className={`h-full ${isVotedFor ? 'bg-primary' : 'bg-muted-foreground'}`}
                />
              </div>
            </motion.div>
          )}

          {!hasVoted && (
            <Button
              onClick={() => vote(profile.id)}
              disabled={voting}
              className={`w-full ${isLeft 
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600' 
                : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600'
              }`}
            >
              {voting ? 'Voting...' : 'Vote'}
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/${profile.username}`)}
          >
            View Profile →
          </Button>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <Seo title="Profile Battles | Élanor Caelure" description="Challenge other creators in PvP profile battles and climb the leaderboard." path="/battles" />
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <div className="flex items-center gap-2">
            <Swords className="h-5 w-5 text-primary" />
            <h1 className="text-base sm:text-xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Profile Battles
            </h1>
          </div>
          <Button 
            variant={showLeaderboard ? 'default' : 'outline'}
            size="sm"
            onClick={() => setShowLeaderboard(!showLeaderboard)}
          >
            <Trophy className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Leaderboard</span>
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {showLeaderboard ? (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-500" />
                Top Battle Champions
              </h2>
              
              {leaderboard.length === 0 ? (
                <p className="text-center text-muted-foreground py-12">
                  No champions yet! Be the first to compete.
                </p>
              ) : (
                leaderboard.map((profile, index) => (
                  <motion.div
                    key={profile.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-4 p-4 rounded-xl ${
                      index === 0 ? 'bg-yellow-500/20 border border-yellow-500/50' :
                      index === 1 ? 'bg-gray-400/20 border border-gray-400/50' :
                      index === 2 ? 'bg-amber-700/20 border border-amber-700/50' :
                      'bg-card border border-border'
                    }`}
                  >
                    <div className="text-2xl font-bold w-8">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </div>
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-border">
                      {profile.avatar_url ? (
                        <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg font-bold">
                          {profile.display_name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{profile.display_name}</h3>
                      <p className="text-sm text-muted-foreground">@{profile.username}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{profile.battle_wins} wins</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 justify-end">
                        <Zap className="h-3 w-3" />
                        {profile.battle_rating} rating
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          ) : loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Swords className="h-12 w-12 text-primary" />
              </motion.div>
              <p className="mt-4 text-muted-foreground">Finding opponents...</p>
            </motion.div>
          ) : currentBattle ? (
            <motion.div
              key="battle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Battle Header */}
              <div className="text-center space-y-2">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full"
                >
                  <Timer className="h-4 w-4" />
                  <span className="font-mono font-bold">{timeLeft}</span>
                </motion.div>
                <h2 className="text-3xl font-display font-bold">
                  Who has the <span className="text-primary">better</span> profile?
                </h2>
                <p className="text-muted-foreground flex items-center justify-center gap-2">
                  <Users className="h-4 w-4" />
                  {currentBattle.votes_a + currentBattle.votes_b} total votes
                </p>
              </div>

              {/* Battle Arena */}
              <div className="flex flex-col md:flex-row gap-6 items-stretch">
                <ProfileCard 
                  profile={currentBattle.profile_a} 
                  votes={currentBattle.votes_a}
                  isLeft
                  isWinning={currentBattle.votes_a > currentBattle.votes_b}
                />
                
                <div className="flex md:flex-col items-center justify-center gap-4 py-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="bg-gradient-to-br from-primary to-accent p-3 rounded-full"
                  >
                    <Swords className="h-8 w-8 text-white" />
                  </motion.div>
                  <span className="font-display text-2xl font-bold text-muted-foreground">VS</span>
                </div>
                
                <ProfileCard 
                  profile={currentBattle.profile_b} 
                  votes={currentBattle.votes_b}
                  isLeft={false}
                  isWinning={currentBattle.votes_b > currentBattle.votes_a}
                />
              </div>

              {/* Actions */}
              <div className="flex justify-center">
                <Button variant="outline" onClick={skipBattle} className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  {hasVoted ? 'Next Battle' : 'Skip'}
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No battles available right now.</p>
              <Button onClick={createRandomBattle} className="mt-4">
                Start a Battle
              </Button>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  </>
  );
};

export default Battles;