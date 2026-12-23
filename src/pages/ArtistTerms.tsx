import { useState, useEffect } from 'react';
import { useNavigate } from '@/lib/router-compat';
import Seo from '@/components/Seo';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';

const ArtistTerms = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('Artist Terms & Conditions');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTerms = async () => {
      const { data } = await supabase
        .from('legal_pages')
        .select('title, content')
        .eq('page_key', 'artist-terms')
        .maybeSingle();

      if (data) {
        setTitle(data.title);
        setContent(data.content);
      }
      setLoading(false);
    };
    fetchTerms();
  }, []);

  if (loading) {
    return (
      <>
        <Seo title="Artist Terms | Élanor Caelure" description="Terms for verified artists distributing music on Le Conservatoire." path="/artist-terms" />
      <div className="min-h-screen flex items-center justify-center void-pattern">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
      </>
    );
  }

  return (
    <>
      <Seo title="Artist Terms | Élanor Caelure" description="Terms for verified artists distributing music on Le Conservatoire." path="/artist-terms" />
    <div className="min-h-screen void-pattern">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <VoidLogo />
        </div>

        <div className="glass-card p-8">
          <h1 className="text-3xl font-bold text-foreground mb-6">{title}</h1>
          <div className="prose prose-invert max-w-none whitespace-pre-line text-muted-foreground">
            {content.split('\n').map((line, i) => {
              if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-foreground mt-6 mb-3">{line.slice(2)}</h1>;
              if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-semibold text-foreground mt-5 mb-2">{line.slice(3)}</h2>;
              if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-medium text-foreground mt-4 mb-2">{line.slice(4)}</h3>;
              if (line.startsWith('- ')) return <li key={i} className="ml-4 mb-1">{line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')}</li>;
              if (line.startsWith('*') && line.endsWith('*')) return <p key={i} className="text-sm italic mt-4">{line.replace(/\*/g, '')}</p>;
              if (line.trim() === '') return <br key={i} />;
              return <p key={i} className="mb-2">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
            })}
          </div>
        </div>
      </div>
    </div>
  </>
  );
};

export default ArtistTerms;
