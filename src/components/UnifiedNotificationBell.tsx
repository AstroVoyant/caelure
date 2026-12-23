import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

interface UnifiedNotification {
  id: string;
  title: string;
  message: string;
  type: 'platform' | 'order' | 'battle';
  icon: string;
  is_read: boolean;
  created_at: string;
  action?: string;
}

const UnifiedNotificationBell = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<UnifiedNotification[]>([]);
  const [open, setOpen] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    fetchAll();
  }, [user]);

  const fetchAll = async () => {
    if (!user) return;

    const { data: prof } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user.id)
      .single();

    if (!prof) return;
    setProfileId(prof.id);

    const all: UnifiedNotification[] = [];

    // Platform notifications
    const [{ data: notifs }, { data: reads }] = await Promise.all([
      supabase.from('platform_notifications').select('*').eq('is_active', true).order('created_at', { ascending: false }).limit(15),
      supabase.from('user_notification_reads').select('notification_id').eq('user_id', user.id),
    ]);
    const readIds = new Set(reads?.map(r => r.notification_id) || []);
    (notifs || []).forEach(n => {
      const typeIcon = n.notification_type === 'update' ? '🔄' : n.notification_type === 'alert' ? '⚠️' : n.notification_type === 'promotion' ? '🎉' : '📢';
      all.push({
        id: `platform-${n.id}`,
        title: n.title,
        message: n.message,
        type: 'platform',
        icon: typeIcon,
        is_read: readIds.has(n.id),
        created_at: n.created_at,
      });
    });

    // Order notifications
    const { data: orders } = await supabase
      .from('order_notifications')
      .select('*')
      .eq('seller_profile_id', prof.id)
      .order('created_at', { ascending: false })
      .limit(10);
    (orders || []).forEach(n => {
      all.push({
        id: `order-${n.id}`,
        title: 'New order received',
        message: 'You have a new shop order!',
        type: 'order',
        icon: '🛒',
        is_read: n.is_read,
        created_at: n.created_at,
        action: '/shop-operate',
      });
    });

    // Battle challenges
    const lastChecked = localStorage.getItem(`battle_last_checked_${prof.id}`);
    const { data: battles } = await supabase
      .from('profile_battles')
      .select('*')
      .eq('profile_b_id', prof.id)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(10);
    for (const b of (battles || [])) {
      const { data: challenger } = await supabase
        .from('profiles')
        .select('display_name')
        .eq('id', b.profile_a_id)
        .single();
      all.push({
        id: `battle-${b.id}`,
        title: 'Battle Challenge!',
        message: `${challenger?.display_name || 'Someone'} challenged you!`,
        type: 'battle',
        icon: '⚔️',
        is_read: lastChecked ? new Date(b.created_at) <= new Date(lastChecked) : false,
        created_at: b.created_at,
        action: '/battles',
      });
    }

    all.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    setNotifications(all);
  };

  // Realtime for platform notifications
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel('unified-platform-notifs')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'platform_notifications' }, () => fetchAll())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user]);

  // Realtime for order notifications
  useEffect(() => {
    if (!profileId) return;
    const channel = supabase
      .channel('unified-order-notifs')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'order_notifications', filter: `seller_profile_id=eq.${profileId}` }, () => fetchAll())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [profileId]);

  const markAllRead = async () => {
    if (!user || !profileId) return;

    // Mark platform notifications
    const unreadPlatform = notifications.filter(n => n.type === 'platform' && !n.is_read);
    if (unreadPlatform.length > 0) {
      await supabase.from('user_notification_reads').insert(
        unreadPlatform.map(n => ({
          user_id: user.id,
          notification_id: n.id.replace('platform-', ''),
        }))
      );
    }

    // Mark order notifications
    await supabase
      .from('order_notifications')
      .update({ is_read: true })
      .eq('seller_profile_id', profileId)
      .eq('is_read', false);

    // Mark battles
    localStorage.setItem(`battle_last_checked_${profileId}`, new Date().toISOString());

    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  const handleClick = (notif: UnifiedNotification) => {
    if (notif.type === 'platform' && !notif.is_read && user) {
      supabase.from('user_notification_reads').insert({
        user_id: user.id,
        notification_id: notif.id.replace('platform-', ''),
      });
    }
    if (notif.action) navigate(notif.action);
    setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, is_read: true } : n));
  };

  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  if (!user) return null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 min-w-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground">
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="flex items-center justify-between p-3 border-b border-border">
          <h3 className="font-semibold text-sm">Notifications</h3>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs text-primary hover:underline">
              Mark all read
            </button>
          )}
        </div>
        <ScrollArea className="max-h-80">
          {notifications.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground text-center">No notifications yet</p>
          ) : (
            notifications.map((n) => (
              <button
                key={n.id}
                onClick={() => handleClick(n)}
                className={`w-full text-left p-3 border-b border-border/50 hover:bg-muted/50 transition-colors ${
                  !n.is_read ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-base mt-0.5">{n.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium truncate">{n.title}</p>
                      {!n.is_read && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{n.message}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{timeAgo(n.created_at)}</p>
                  </div>
                </div>
              </button>
            ))
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default UnifiedNotificationBell;
