import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Profile, ProfileTemplate } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/hooks/use-toast';
import { Copy, Download, Upload, Trash2, Share2, Loader2, Globe, Lock } from 'lucide-react';

interface TemplateManagerProps {
  profile: Profile;
  onApplyTemplate: (template: Partial<Profile>) => void;
}

// Pre-built template presets
const presetTemplates = [
  {
    name: 'Cyber Neon',
    theme: 'cyberpunk',
    name_decoration: 'neon-flicker',
    avatar_decoration: 'neon-border',
    font_family: 'display',
    preview: 'bg-gradient-to-br from-yellow-400/30 to-cyan-500/30',
  },
  {
    name: 'Dreamy Pastel',
    theme: 'pastel',
    name_decoration: 'fade-in',
    avatar_decoration: 'hearts',
    font_family: 'elegant',
    preview: 'bg-gradient-to-br from-pink-200/50 to-blue-200/50',
  },
  {
    name: 'Dark Void',
    theme: 'void',
    name_decoration: 'glitch',
    avatar_decoration: 'glow',
    font_family: 'mono',
    preview: 'bg-gradient-to-br from-purple-900/50 to-cyan-900/30',
  },
  {
    name: 'Ocean Wave',
    theme: 'ocean',
    name_decoration: 'wave',
    avatar_decoration: 'bubbles',
    font_family: 'default',
    preview: 'bg-gradient-to-br from-blue-600/40 to-teal-500/30',
  },
  {
    name: 'Sunset Glow',
    theme: 'sunset',
    name_decoration: 'fire',
    avatar_decoration: 'fire-ring',
    font_family: 'bold',
    preview: 'bg-gradient-to-br from-orange-500/40 to-pink-500/30',
  },
  {
    name: 'Forest Zen',
    theme: 'forest',
    name_decoration: 'fade-in',
    avatar_decoration: 'ring',
    font_family: 'serif',
    preview: 'bg-gradient-to-br from-green-700/40 to-emerald-500/30',
  },
  {
    name: 'Rainbow Party',
    theme: 'gradient',
    name_decoration: 'rainbow',
    avatar_decoration: 'rainbow-ring',
    font_family: 'cursive',
    preview: 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500',
  },
  {
    name: 'Minimalist Pro',
    theme: 'minimalist',
    name_decoration: 'none',
    avatar_decoration: 'none',
    font_family: 'minimal',
    preview: 'bg-neutral-800',
  },
  {
    name: 'Gaming Elite',
    theme: 'neon',
    name_decoration: 'glitch',
    avatar_decoration: 'lightning',
    font_family: 'display',
    preview: 'bg-black border-2 border-pink-500',
  },
  {
    name: 'Royal Crown',
    theme: 'void',
    name_decoration: 'crown',
    avatar_decoration: 'crown',
    font_family: 'elegant',
    preview: 'bg-gradient-to-br from-purple-800/50 to-yellow-600/20',
  },
  {
    name: 'Tech Glitch',
    theme: 'cyberpunk',
    name_decoration: 'glitch',
    avatar_decoration: 'glitch-border',
    font_family: 'mono',
    preview: 'bg-gradient-to-br from-green-500/20 to-black',
  },
  {
    name: 'Music Vibes',
    theme: 'neon',
    name_decoration: 'bounce',
    avatar_decoration: 'music-notes',
    font_family: 'display',
    preview: 'bg-gradient-to-br from-pink-600/40 to-purple-600/40',
  },
];

const TemplateManager = ({ profile, onApplyTemplate }: TemplateManagerProps) => {
  const [templates, setTemplates] = useState<ProfileTemplate[]>([]);
  const [publicTemplates, setPublicTemplates] = useState<ProfileTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateDescription, setTemplateDescription] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [creatorName, setCreatorName] = useState(profile.display_name || '');
  const [activeTab, setActiveTab] = useState<'presets' | 'my' | 'browse'>('presets');

  useEffect(() => {
    fetchTemplates();
    fetchPublicTemplates();
  }, [profile.id]);

  const fetchTemplates = async () => {
    try {
      const { data, error } = await supabase
        .from('profile_templates')
        .select('*')
        .eq('profile_id', profile.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTemplates(data as ProfileTemplate[]);
    } catch (error) {
      console.error('Error fetching templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPublicTemplates = async () => {
    try {
      const { data, error } = await supabase
        .from('profile_templates')
        .select('*')
        .neq('profile_id', profile.id)
        .eq('is_public', true)
        .order('uses_count', { ascending: false })
        .limit(20);

      if (error) throw error;
      setPublicTemplates(data as ProfileTemplate[]);
    } catch (error) {
      console.error('Error fetching public templates:', error);
    }
  };

  const saveAsTemplate = async () => {
    if (!templateName.trim()) {
      toast({ title: 'Please enter a template name', variant: 'destructive' });
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase
        .from('profile_templates')
        .insert({
          profile_id: profile.id,
          name: templateName,
          description: templateDescription || null,
          theme: profile.theme,
          name_decoration: profile.name_decoration,
          avatar_decoration: profile.avatar_decoration,
          font_family: profile.font_family,
          font_color: profile.font_color,
          bio_font_color: profile.bio_font_color,
          video_background_url: profile.video_background_url,
          image_background_url: profile.image_background_url,
          music_url: profile.music_url,
          use_video_audio: profile.use_video_audio,
          is_public: isPublic,
          creator_name: isPublic ? creatorName : null,
        });

      if (error) throw error;

      toast({ title: 'Template saved!' });
      setTemplateName('');
      setTemplateDescription('');
      setIsPublic(false);
      fetchTemplates();
      if (isPublic) fetchPublicTemplates();
    } catch (error) {
      console.error('Error saving template:', error);
      toast({ title: 'Failed to save template', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const applyTemplate = async (template: ProfileTemplate) => {
    onApplyTemplate({
      theme: template.theme as Profile['theme'],
      name_decoration: template.name_decoration as Profile['name_decoration'],
      avatar_decoration: template.avatar_decoration as Profile['avatar_decoration'],
      font_family: template.font_family as Profile['font_family'],
      font_color: template.font_color,
      bio_font_color: template.bio_font_color,
      video_background_url: template.video_background_url,
      image_background_url: template.image_background_url,
      music_url: template.music_url,
      use_video_audio: template.use_video_audio,
    });

    // Increment uses count for public templates
    if (template.profile_id !== profile.id) {
      await supabase
        .from('profile_templates')
        .update({ uses_count: template.uses_count + 1 })
        .eq('id', template.id);
    }

    toast({ title: 'Template applied!' });
  };

  const deleteTemplate = async (templateId: string) => {
    try {
      const { error } = await supabase
        .from('profile_templates')
        .delete()
        .eq('id', templateId);

      if (error) throw error;

      setTemplates(templates.filter(t => t.id !== templateId));
      toast({ title: 'Template deleted!' });
    } catch (error) {
      console.error('Error deleting template:', error);
      toast({ title: 'Failed to delete template', variant: 'destructive' });
    }
  };

  const toggleTemplateVisibility = async (templateId: string, currentlyPublic: boolean) => {
    try {
      const { error } = await supabase
        .from('profile_templates')
        .update({ is_public: !currentlyPublic })
        .eq('id', templateId);

      if (error) throw error;

      setTemplates(templates.map(t => 
        t.id === templateId ? { ...t, is_public: !currentlyPublic } as ProfileTemplate : t
      ));
      toast({ title: currentlyPublic ? 'Template is now private' : 'Template is now public!' });
      fetchPublicTemplates();
    } catch (error) {
      console.error('Error toggling template visibility:', error);
      toast({ title: 'Failed to update template', variant: 'destructive' });
    }
  };

  const TemplateCard = ({ template, isOwn = false }: { template: ProfileTemplate; isOwn?: boolean }) => (
    <div className="glass-card p-4 space-y-3">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-foreground">{template.name}</h4>
          {template.description && (
            <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
          )}
          {!isOwn && (template as any).creator_name && (
            <p className="text-xs text-muted-foreground mt-1">by {(template as any).creator_name}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isOwn && (
            <button
              onClick={() => toggleTemplateVisibility(template.id, (template as any).is_public || false)}
              className={`p-1.5 rounded-full transition-colors ${
                (template as any).is_public 
                  ? 'bg-green-500/20 text-green-500' 
                  : 'bg-secondary text-muted-foreground'
              }`}
              title={(template as any).is_public ? 'Public - click to make private' : 'Private - click to share publicly'}
            >
              {(template as any).is_public ? <Globe className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            </button>
          )}
          {!isOwn && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Download className="h-3 w-3" />
              {template.uses_count}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <span className="px-2 py-1 bg-secondary rounded">{template.theme}</span>
        {template.name_decoration && template.name_decoration !== 'none' && (
          <span className="px-2 py-1 bg-secondary rounded">{template.name_decoration}</span>
        )}
        {template.avatar_decoration && template.avatar_decoration !== 'none' && (
          <span className="px-2 py-1 bg-secondary rounded">{template.avatar_decoration}</span>
        )}
        {template.music_url && (
          <span className="px-2 py-1 bg-secondary rounded">🎵 Music</span>
        )}
        {(template.video_background_url || template.image_background_url) && (
          <span className="px-2 py-1 bg-secondary rounded">🖼 Background</span>
        )}
      </div>

      <div className="flex gap-2">
        <Button size="sm" onClick={() => applyTemplate(template)} className="flex-1">
          <Copy className="h-3 w-3 mr-1" />
          Apply
        </Button>
        {isOwn && (
          <Button size="sm" variant="ghost" onClick={() => deleteTemplate(template.id)}>
            <Trash2 className="h-3 w-3 text-destructive" />
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Save Current as Template */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-lg font-display font-semibold text-foreground">Save Current Style</h3>
        <p className="text-sm text-muted-foreground">
          Save your current profile style as a template to reuse or share with others.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Template Name</Label>
            <Input
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="My Awesome Style"
              className="bg-secondary"
            />
          </div>
          <div className="space-y-2">
            <Label>Description (optional)</Label>
            <Input
              value={templateDescription}
              onChange={(e) => setTemplateDescription(e.target.value)}
              placeholder="Dark theme with neon effects"
              className="bg-secondary"
            />
          </div>
        </div>

        {/* Share publicly toggle */}
        <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
          <div>
            <Label className="text-foreground">Share publicly</Label>
            <p className="text-sm text-muted-foreground">Allow others to discover and use this template</p>
          </div>
          <Switch
            checked={isPublic}
            onCheckedChange={setIsPublic}
          />
        </div>

        {/* Creator name (shown when public) */}
        {isPublic && (
          <div className="space-y-2">
            <Label>Creator Name (shown to others)</Label>
            <Input
              value={creatorName}
              onChange={(e) => setCreatorName(e.target.value)}
              placeholder="Your name or username"
              className="bg-secondary"
            />
          </div>
        )}

        <Button onClick={saveAsTemplate} disabled={saving} className="bg-gradient-glow">
          {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Share2 className="h-4 w-4 mr-2" />}
          {isPublic ? 'Save & Share Template' : 'Save as Template'}
        </Button>
      </div>

      {/* Template Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === 'presets' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('presets')}
        >
          Presets
        </Button>
        <Button
          variant={activeTab === 'my' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('my')}
        >
          My Templates
        </Button>
        <Button
          variant={activeTab === 'browse' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('browse')}
        >
          Browse
        </Button>
      </div>

      {/* Presets */}
      {activeTab === 'presets' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {presetTemplates.map((preset) => (
            <button
              key={preset.name}
              onClick={() => onApplyTemplate({
                theme: preset.theme as Profile['theme'],
                name_decoration: preset.name_decoration as Profile['name_decoration'],
                avatar_decoration: preset.avatar_decoration as Profile['avatar_decoration'],
                font_family: preset.font_family as Profile['font_family'],
              })}
              className={`p-4 rounded-xl border border-border text-left transition-all hover:scale-105 hover:border-primary ${preset.preview}`}
            >
              <h4 className="font-semibold text-foreground mb-1">{preset.name}</h4>
              <div className="flex flex-wrap gap-1 text-xs">
                <span className="px-2 py-0.5 bg-background/50 rounded">{preset.theme}</span>
                <span className="px-2 py-0.5 bg-background/50 rounded">{preset.name_decoration}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Templates List */}
      {loading && activeTab !== 'presets' ? (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : activeTab === 'my' ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {templates.length === 0 ? (
            <div className="col-span-2 text-center py-8 text-muted-foreground">
              <Upload className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No templates yet. Save your current style to create one!</p>
            </div>
          ) : (
            templates.map((template) => (
              <TemplateCard key={template.id} template={template} isOwn />
            ))
          )}
        </div>
      ) : activeTab === 'browse' ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {publicTemplates.length === 0 ? (
            <div className="col-span-2 text-center py-8 text-muted-foreground">
              <p>No public templates available yet.</p>
            </div>
          ) : (
            publicTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))
          )}
        </div>
      ) : null}
    </div>
  );
};

export default TemplateManager;
