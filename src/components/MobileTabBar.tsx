import { useLocation, useNavigate } from '@/lib/router-compat';
import { Home, Compass, GalleryHorizontal, Store, Settings, Crown } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { haptic } from '@/lib/haptics';

const MobileTabBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    if (user) {
      supabase
        .from('profiles')
        .select('tier')
        .eq('user_id', user.id)
        .single()
        .then(({ data }) => {
          if (data?.tier === 'owner') setIsOwner(true);
        });
    }
  }, [user]);

  if (!user) return null;

  const hiddenPaths = ['/', '/auth', '/onboarding', '/demo', '/privacy-policy', '/terms-of-service', '/refund-policy', '/artist-terms'];
  const isProfilePage = location.pathname.match(/^\/[^/]+$/) && !hiddenPaths.includes(location.pathname) &&
    !['home', 'admin', 'showcase', 'discover', 'upgrade', 'voidsounds', 'artists', 'owner', 'moderator', 'admin-dashboard', 'artist-dashboard', 'shop-operate', 'customize', 'battles'].includes(location.pathname.slice(1));

  if (hiddenPaths.includes(location.pathname) || isProfilePage) return null;

  const tabs = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: GalleryHorizontal, label: 'Atelier', path: '/showcase' },
    { icon: Store, label: 'Shop', path: '/shop-operate' },
    ...(isOwner ? [{ icon: Crown, label: 'Owner', path: '/owner' }] : []),
    { icon: Settings, label: 'Settings', path: '/admin' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="bg-card/95 backdrop-blur-xl border-t border-border/50 px-1 pb-[calc(env(safe-area-inset-bottom)+2px)]">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            return (
              <button
                key={tab.path}
                onClick={() => { haptic('selection'); navigate(tab.path); }}
                className={`flex flex-col items-center gap-0.5 py-2 px-3 min-w-0 flex-1 transition-all duration-200 ${
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className={`relative ${isActive ? 'scale-110' : ''} transition-transform duration-200`}>
                  <tab.icon className="h-5 w-5" />
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                  )}
                </div>
                <span className="text-[10px] font-medium truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MobileTabBar;
