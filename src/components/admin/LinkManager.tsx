import { useState, useMemo } from 'react';
import { SocialLink } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2, Edit2, X, Check, Sparkles } from 'lucide-react';
import { validateUrl } from '@/lib/validators';
import { toast } from '@/hooks/use-toast';
import { useGeoLocation } from '@/hooks/useGeoLocation';
import { LinkAnalytics } from '@/hooks/useAnalytics';

interface LinkManagerProps {
  links: SocialLink[];
  analytics?: LinkAnalytics[];
  onAdd: (link: Omit<SocialLink, 'id' | 'profile_id' | 'created_at' | 'updated_at'>) => void;
  onUpdate: (id: string, updates: Partial<SocialLink>) => void;
  onDelete: (id: string) => void;
  onReorder: (links: SocialLink[]) => void;
}

const allPlatforms = [
  'twitter', 'instagram', 'youtube', 'github', 'linkedin', 
  'spotify', 'twitch', 'pinterest', 'patreon', 'facebook', 
  'discord', 'tiktok', 'snapchat', 'reddit', 'telegram',
  'whatsapp', 'medium', 'substack', 'behance', 'dribbble',
  'website', 'email', 'other'
];

const LinkManager = ({ links, analytics = [], onAdd, onUpdate, onDelete, onReorder }: LinkManagerProps) => {
  const { isIndia } = useGeoLocation();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newLink, setNewLink] = useState({ platform: '', url: '', label: '' });
  const [editLink, setEditLink] = useState({ platform: '', url: '', label: '' });

  const optimizedLinks = useMemo(() => {
    if (!analytics.length) return null;
    const clickMap = analytics.reduce((acc, curr) => ({ ...acc, [curr.link_id]: curr.total_clicks }), {} as Record<string, number>);
    const sorted = [...links].sort((a, b) => (clickMap[b.id] || 0) - (clickMap[a.id] || 0));
    
    const currentIds = links.map(l => l.id).join(',');
    const sortedIds = sorted.map(l => l.id).join(',');
    
    return currentIds !== sortedIds ? sorted : null;
  }, [links, analytics]);

  const handleOptimize = () => {
    if (optimizedLinks) {
      onReorder(optimizedLinks);
      toast({
        title: "Concierge: Links Optimized",
        description: "Reordered by popularity.",
      });
    }
  };

  const platforms = isIndia 
    ? allPlatforms.filter(p => p !== 'tiktok')
    : allPlatforms;

  const handleAdd = () => {
    if (!newLink.platform || !newLink.url) {
      toast({ title: 'Please fill in platform and URL', variant: 'destructive' });
      return;
    }

    const validation = validateUrl(newLink.url);
    if (!validation.isValid) {
      toast({ title: validation.error || 'Invalid URL', variant: 'destructive' });
      return;
    }
    
    onAdd({
      platform: newLink.platform,
      url: newLink.url,
      label: newLink.label || null,
      display_order: links.length,
      is_active: true,
    });
    
    setNewLink({ platform: '', url: '', label: '' });
    setIsAdding(false);
  };

  const handleEdit = (link: SocialLink) => {
    setEditingId(link.id);
    setEditLink({ platform: link.platform, url: link.url, label: link.label || '' });
  };

  const handleSaveEdit = (id: string) => {
    const validation = validateUrl(editLink.url);
    if (!validation.isValid) {
      toast({ title: validation.error || 'Invalid URL', variant: 'destructive' });
      return;
    }

    onUpdate(id, {
      platform: editLink.platform,
      url: editLink.url,
      label: editLink.label || null,
    });
    setEditingId(null);
  };

  const handleMoveUp = (index: number) => {
    if (index <= 0 || index >= links.length) return;
    const newLinks = [...links];
    const previous = newLinks[index - 1];
    const current = newLinks[index];
    if (!previous || !current) return;
    newLinks[index - 1] = current;
    newLinks[index] = previous;
    onReorder(newLinks);
  };

  const handleMoveDown = (index: number) => {
    if (index < 0 || index >= links.length - 1) return;
    const newLinks = [...links];
    const current = newLinks[index];
    const next = newLinks[index + 1];
    if (!current || !next) return;
    newLinks[index] = next;
    newLinks[index + 1] = current;
    onReorder(newLinks);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-display font-semibold text-foreground">Manage Links</h2>
          {optimizedLinks && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleOptimize}
              className="h-8 gap-2 bg-primary/10 border-primary/20 text-primary hover:bg-primary/20 animate-pulse"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Optimize
            </Button>
          )}
        </div>
        <Button onClick={() => setIsAdding(true)} disabled={isAdding} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Link
        </Button>
      </div>

      {isAdding && (
        <div className="glass-card p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select value={newLink.platform} onValueChange={(v) => setNewLink({ ...newLink, platform: v })}>
                <SelectTrigger className="bg-secondary">
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent>
                  {platforms.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>URL</Label>
              <Input
                value={newLink.url}
                onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                placeholder="https://..."
                className="bg-secondary"
              />
            </div>
            <div className="space-y-2">
              <Label>Label (optional)</Label>
              <Input
                value={newLink.label}
                onChange={(e) => setNewLink({ ...newLink, label: e.target.value })}
                placeholder="Custom label"
                className="bg-secondary"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd} className="bg-primary text-primary-foreground">Save</Button>
            <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {links.map((link, index) => (
          <div key={link.id} className="glass-card p-4 flex items-center gap-4">
            <div className="flex flex-col gap-1">
              <button
                onClick={() => handleMoveUp(index)}
                disabled={index === 0}
                className="text-muted-foreground hover:text-foreground disabled:opacity-30"
              >
                ▲
              </button>
              <button
                onClick={() => handleMoveDown(index)}
                disabled={index === links.length - 1}
                className="text-muted-foreground hover:text-foreground disabled:opacity-30"
              >
                ▼
              </button>
            </div>

            {editingId === link.id ? (
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select value={editLink.platform} onValueChange={(v) => setEditLink({ ...editLink, platform: v })}>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {platforms.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  value={editLink.url}
                  onChange={(e) => setEditLink({ ...editLink, url: e.target.value })}
                  className="bg-secondary"
                />
                <Input
                  value={editLink.label}
                  onChange={(e) => setEditLink({ ...editLink, label: e.target.value })}
                  className="bg-secondary"
                />
              </div>
            ) : (
              <div className="flex-1">
                <p className="font-medium text-foreground">
                  {link.label || link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}
                </p>
                <p className="text-sm text-muted-foreground truncate">{link.url}</p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Switch
                checked={link.is_active}
                onCheckedChange={(checked) => onUpdate(link.id, { is_active: checked })}
              />
              
              {editingId === link.id ? (
                <>
                  <Button size="icon" variant="ghost" onClick={() => handleSaveEdit(link.id)}>
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => setEditingId(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Button size="icon" variant="ghost" onClick={() => handleEdit(link)}>
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => onDelete(link.id)} className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        ))}

        {links.length === 0 && (
          <div className="glass-card p-8 text-center">
            <p className="text-muted-foreground">No links yet. Add your first link!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkManager;
