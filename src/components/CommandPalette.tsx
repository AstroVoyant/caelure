import { useEffect, useState } from 'react';
import { useNavigate } from '@/lib/router-compat';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import {
  Home, Compass, GalleryHorizontal, Store, Settings, Music, Users, Mail, LogIn,
  Sparkles, ScrollText, ShieldCheck,
} from 'lucide-react';
import { useAteliers } from '@/hooks/useAteliers';
import { useAuth } from '@/contexts/AuthContext';

/**
 * The Concierge — a ⌘K palette that lets members traverse the Maison quickly.
 * Registered once at the app root. Open with Cmd/Ctrl+K, /, or the ` key.
 */
const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { ateliers } = useAteliers();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (!inField && e.key === '/') {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (to: string) => {
    setOpen(false);
    navigate(to);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Concierge — type a page, atelier, or action…" />
      <CommandList>
        <CommandEmpty>Nothing quite matches. Try another word.</CommandEmpty>

        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => go('/home')}>
            <Home className="mr-2 h-4 w-4" /> Home
          </CommandItem>
          <CommandItem onSelect={() => go('/discover')}>
            <Compass className="mr-2 h-4 w-4" /> Discover
          </CommandItem>
          <CommandItem onSelect={() => go('/showcase')}>
            <GalleryHorizontal className="mr-2 h-4 w-4" /> Atelier
          </CommandItem>
          <CommandItem onSelect={() => go('/voidsounds')}>
            <Music className="mr-2 h-4 w-4" /> Le Conservatoire
          </CommandItem>
          <CommandItem onSelect={() => go('/artists')}>
            <Users className="mr-2 h-4 w-4" /> Artists
          </CommandItem>
          <CommandItem onSelect={() => go('/shop-operate')}>
            <Store className="mr-2 h-4 w-4" /> Shop
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          {user ? (
            <>
              <CommandItem onSelect={() => go('/admin')}>
                <Settings className="mr-2 h-4 w-4" /> Settings
              </CommandItem>
              <CommandItem onSelect={() => go('/onboarding')}>
                <Sparkles className="mr-2 h-4 w-4" /> Revisit the introduction
              </CommandItem>
            </>
          ) : (
            <>
              <CommandItem onSelect={() => go('/auth')}>
                <LogIn className="mr-2 h-4 w-4" /> Sign in
              </CommandItem>
              <CommandItem onSelect={() => go('/apply')}>
                <Mail className="mr-2 h-4 w-4" /> Apply for membership
              </CommandItem>
            </>
          )}
          <CommandItem onSelect={() => go('/privacy-policy')}>
            <ShieldCheck className="mr-2 h-4 w-4" /> Privacy
          </CommandItem>
          <CommandItem onSelect={() => go('/terms-of-service')}>
            <ScrollText className="mr-2 h-4 w-4" /> Terms
          </CommandItem>
        </CommandGroup>

        {ateliers.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Ateliers">
              {ateliers.slice(0, 8).map((a) => (
                <CommandItem
                  key={a.id}
                  value={`${a.name} ${a.tagline}`}
                  onSelect={() => go(`/showcase?atelier=${a.id}`)}
                >
                  <span
                    className="mr-2 inline-block h-3 w-3 rounded-full border border-white/20"
                    style={{ background: a.accent }}
                  />
                  <span className="flex-1">{a.name}</span>
                  <span className="text-xs opacity-60">{a.tagline}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
