import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { FileText, Save, Loader2 } from 'lucide-react';

interface LegalPage {
  id: string;
  page_key: string;
  title: string;
  content: string;
  updated_at: string | null;
}

const LegalPagesEditor = () => {
  const [pages, setPages] = useState<LegalPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [editedContent, setEditedContent] = useState<Record<string, string>>({});
  const [editedTitles, setEditedTitles] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    const { data, error } = await supabase
      .from('legal_pages')
      .select('*')
      .order('page_key');

    if (!error && data) {
      setPages(data);
      const contentMap: Record<string, string> = {};
      const titleMap: Record<string, string> = {};
      data.forEach((p) => {
        contentMap[p.page_key] = p.content;
        titleMap[p.page_key] = p.title;
      });
      setEditedContent(contentMap);
      setEditedTitles(titleMap);
    }
    setLoading(false);
  };

  const handleSave = async (pageKey: string) => {
    setSaving(pageKey);
    const { error } = await supabase
      .from('legal_pages')
      .update({
        content: editedContent[pageKey] || '',
        title: editedTitles[pageKey] || '',
        updated_at: new Date().toISOString(),
      })
      .eq('page_key', pageKey);

    if (error) {
      toast({ title: 'Failed to save', variant: 'destructive' });
    } else {
      toast({ title: 'Saved successfully!' });
      fetchPages();
    }
    setSaving(null);
  };

  const pageLabels: Record<string, string> = {
    privacy_policy: 'Privacy Policy',
    terms_of_service: 'Terms of Service',
    refund_policy: 'Refund Policy',
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Legal Pages Editor</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Edit the content of your legal pages. Leave content empty to use the default hardcoded content.
        Content supports plain text with line breaks.
      </p>

      <Tabs defaultValue="privacy_policy">
        <TabsList className="mb-4 flex-wrap h-auto">
          {Object.entries(pageLabels).map(([key, label]) => (
            <TabsTrigger key={key} value={key} className="text-xs sm:text-sm">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(pageLabels).map(([key, label]) => (
          <TabsContent key={key} value={key}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{label}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Page Title</Label>
                  <Input
                    value={editedTitles[key] || ''}
                    onChange={(e) => setEditedTitles({ ...editedTitles, [key]: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Content (HTML supported)</Label>
                  <Textarea
                    value={editedContent[key] || ''}
                    onChange={(e) => setEditedContent({ ...editedContent, [key]: e.target.value })}
                    rows={20}
                    className="font-mono text-sm"
                    placeholder={`Enter custom ${label} content here. Leave empty to use default content.`}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Last updated: {(() => {
                      const updatedAt = pages.find((page) => page.page_key === key)?.updated_at;
                      return updatedAt ? new Date(updatedAt).toLocaleString() : 'Never';
                    })()}
                  </p>
                  <Button onClick={() => handleSave(key)} disabled={saving === key} className="gap-2">
                    {saving === key ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default LegalPagesEditor;
