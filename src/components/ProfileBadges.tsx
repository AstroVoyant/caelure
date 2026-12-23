import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Crown, CheckCircle, Star, Palette, Gem, Heart, Trophy, Code, Megaphone, Handshake, Bug, FlaskConical } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import type { UserTier } from '@/types/database';

interface Badge {
  id: string;
  name: string;
  display_name: string;
  icon: string;
  color: string;
  description: string | null;
}

interface ProfileBadgesProps {
  profileId: string;
  tier?: UserTier;
  className?: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  crown: Crown,
  'check-circle': CheckCircle,
  star: Star,
  palette: Palette,
  gem: Gem,
  heart: Heart,
  trophy: Trophy,
  code: Code,
  megaphone: Megaphone,
  handshake: Handshake,
  bug: Bug,
  flask: FlaskConical,
};

// Luxury House tier badges — champagne gold palette
const tierBadges: Record<UserTier, { name: string; icon: string; color: string; description: string } | null> = {
  free: null,
  premium: {
    name: 'Atelier',
    icon: 'gem',
    color: '#c9a96e',
    description: 'An Atelier Member of the House — entrusted with curated themes and refined customization.',
  },
  premium_plus: {
    name: 'Maison',
    icon: 'gem',
    color: '#dcc48c',
    description: 'A Maison Member of the House — privy to the full collection and unreleased compositions.',
  },
  owner: {
    name: 'Founder',
    icon: 'crown',
    color: '#e9d8a6',
    description: 'Founder of the House of Élanor — keeper of the Caelure standard.',
  },
};

const ProfileBadges = ({ profileId, tier, className = '' }: ProfileBadgesProps) => {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    fetchBadges();
  }, [profileId]);

  const fetchBadges = async () => {
    try {
      const { data, error } = await supabase
        .from('profile_badges')
        .select(`
          badge_id,
          badges (
            id,
            name,
            display_name,
            icon,
            color,
            description
          )
        `)
        .eq('profile_id', profileId);

      if (error) throw error;
      
      const badgeData = data?.map((pb: any) => pb.badges).filter(Boolean) || [];
      setBadges(badgeData);
    } catch (error) {
      console.error('Error fetching badges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBadgeClick = (badge: Badge) => {
    setSelectedBadge(badge);
    setDialogOpen(true);
  };

  // Create tier badge if applicable
  const tierBadge = tier && tierBadges[tier] ? {
    id: `tier-${tier}`,
    name: tier,
    display_name: tierBadges[tier]!.name,
    icon: tierBadges[tier]!.icon,
    color: tierBadges[tier]!.color,
    description: tierBadges[tier]!.description,
  } : null;

  // Combine tier badge with profile badges, avoiding duplicates
  const allBadges = tierBadge 
    ? [tierBadge, ...badges.filter(b => b.name !== tier)]
    : badges;

  if (loading || allBadges.length === 0) return null;

  const getTierLabel = (badgeName: string): string | null => {
    if (badgeName === 'owner') return 'Founder of the House';
    if (badgeName === 'premium_plus') return 'Maison Member';
    if (badgeName === 'premium') return 'Atelier Member';
    return null;
  };

  return (
    <>
      <div className={`flex items-center gap-1.5 ${className}`}>
        {allBadges.map((badge) => {
          const IconComponent = iconMap[badge.icon] || Star;
          return (
            <Tooltip key={badge.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleBadgeClick(badge)}
                  className="p-1 rounded-full transition-all hover:scale-125 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-primary/50"
                  style={{ backgroundColor: `${badge.color}20` }}
                >
                  <IconComponent 
                    className="h-4 w-4" 
                    style={{ color: badge.color }}
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-medium">{badge.display_name}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              {selectedBadge && (
                <div 
                  className="p-3 rounded-full"
                  style={{ backgroundColor: `${selectedBadge.color}20` }}
                >
                  {(() => {
                    const IconComponent = iconMap[selectedBadge.icon] || Star;
                    return (
                      <IconComponent 
                        className="h-8 w-8" 
                        style={{ color: selectedBadge.color }}
                      />
                    );
                  })()}
                </div>
              )}
              <div>
                <DialogTitle className="text-xl">
                  {selectedBadge?.display_name}
                </DialogTitle>
                {selectedBadge && getTierLabel(selectedBadge.name) && (
                  <span 
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{ 
                      backgroundColor: `${selectedBadge.color}20`,
                      color: selectedBadge.color
                    }}
                  >
                    {getTierLabel(selectedBadge.name)}
                  </span>
                )}
              </div>
            </div>
          </DialogHeader>
          <DialogDescription className="text-base text-muted-foreground pt-2">
            {selectedBadge?.description || 'This badge represents a special achievement or status.'}
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProfileBadges;
