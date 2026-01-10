import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export type AppRole = 'owner' | 'moderator' | 'platform_moderator' | 'admin';

interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  assigned_at: string;
  assigned_by: string | null;
}

export function useModeratorRole() {
  const { user } = useAuth();
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [isModerator, setIsModerator] = useState(false);
  const [isPlatformModerator, setIsPlatformModerator] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasAnyModRole, setHasAnyModRole] = useState(false);

  useEffect(() => {
    if (user) {
      fetchRoles();
      checkOwnerTier();
    } else {
      setRoles([]);
      setIsOwner(false);
      setIsModerator(false);
      setIsPlatformModerator(false);
      setIsAdmin(false);
      setHasAnyModRole(false);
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
      setIsModerator(roleNames.includes('moderator'));
      setIsPlatformModerator(roleNames.includes('platform_moderator'));
      setIsAdmin(roleNames.includes('admin'));
      setHasAnyModRole(roleNames.length > 0);
    } catch (error) {
      console.error('Error fetching user roles:', error);
    } finally {
      setLoading(false);
    }
  };

  const hasRole = (role: AppRole): boolean => {
    return roles.some(r => r.role === role);
  };

  return {
    roles,
    loading,
    isOwner,
    isModerator,
    isPlatformModerator,
    isAdmin,
    hasAnyModRole,
    hasRole,
    refetch: fetchRoles,
  };
}
