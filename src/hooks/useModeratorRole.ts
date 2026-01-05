import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export type AppRole = 'owner' | 'admin' | 'moderator' | 'platform_moderator';

interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  assigned_at: string;
  assigned_by: string | null;
}

// Role hierarchy levels (higher = more power)
const ROLE_LEVELS: Record<AppRole, number> = {
  owner: 4,
  admin: 3,
  moderator: 2,
  platform_moderator: 1,
};

export function useModeratorRole() {
  const { user } = useAuth();
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isModerator, setIsModerator] = useState(false);
  const [isPlatformModerator, setIsPlatformModerator] = useState(false);
  const [hasAnyModRole, setHasAnyModRole] = useState(false);
  const [highestRoleLevel, setHighestRoleLevel] = useState(0);

  useEffect(() => {
    if (user) {
      fetchRoles();
      checkOwnerTier();
    } else {
      setRoles([]);
      setIsOwner(false);
      setIsAdmin(false);
      setIsModerator(false);
      setIsPlatformModerator(false);
      setHasAnyModRole(false);
      setHighestRoleLevel(0);
      setLoading(false);
    }
  }, [user]);

  const checkOwnerTier = async () => {
    if (!user) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('tier')
        .eq('user_id', user.id)
        .single();

      if (!error && data?.tier === 'owner') {
        setIsOwner(true);
        setHasAnyModRole(true);
        setHighestRoleLevel(4);
      }
    } catch (error) {
      console.error('Error checking owner tier:', error);
    }
  };

  const fetchRoles = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .eq('user_id', user.id);

      if (error) throw error;

      const userRoles = (data || []) as UserRole[];
      setRoles(userRoles);

      const roleNames = userRoles.map(r => r.role);
      setIsOwner(roleNames.includes('owner'));
      setIsAdmin(roleNames.includes('admin'));
      setIsModerator(roleNames.includes('moderator'));
      setIsPlatformModerator(roleNames.includes('platform_moderator'));
      setHasAnyModRole(roleNames.length > 0);

      // Calculate highest role level
      const maxLevel = roleNames.reduce((max, role) => {
        return Math.max(max, ROLE_LEVELS[role] || 0);
      }, 0);
      setHighestRoleLevel(maxLevel);
    } catch (error) {
      console.error('Error fetching user roles:', error);
    } finally {
      setLoading(false);
    }
  };

  const hasRole = (role: AppRole): boolean => {
    return roles.some(r => r.role === role);
  };

  // Check if user has at least the specified role level
  const hasRoleLevel = (minRole: AppRole): boolean => {
    return highestRoleLevel >= ROLE_LEVELS[minRole];
  };

  // Check if user can manage another user's role
  const canManageRole = (targetRole: AppRole): boolean => {
    return highestRoleLevel > ROLE_LEVELS[targetRole];
  };

  return {
    roles,
    loading,
    isOwner,
    isAdmin,
    isModerator,
    isPlatformModerator,
    hasAnyModRole,
    highestRoleLevel,
    hasRole,
    hasRoleLevel,
    canManageRole,
    refetch: fetchRoles,
  };
}
