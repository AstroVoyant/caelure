import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Crown, CheckCircle, Star, Palette, Gem } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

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
  className?: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  crown: Crown,
  'check-circle': CheckCircle,
  star: Star,
  palette: Palette,
  gem: Gem,
};

const ProfileBadges = ({ profileId, className = '' }: ProfileBadgesProps) => {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);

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

  if (loading || badges.length === 0) return null;

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {badges.map((badge) => {
        const IconComponent = iconMap[badge.icon] || Star;
        return (
          <Tooltip key={badge.id}>
            <TooltipTrigger asChild>
              <div 
                className="p-1 rounded-full transition-transform hover:scale-110"
                style={{ backgroundColor: `${badge.color}20` }}
              >
                <IconComponent 
                  className="h-4 w-4" 
                  style={{ color: badge.color }}
                />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-medium">{badge.display_name}</p>
              {badge.description && (
                <p className="text-xs text-muted-foreground">{badge.description}</p>
              )}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
};

export default ProfileBadges;
