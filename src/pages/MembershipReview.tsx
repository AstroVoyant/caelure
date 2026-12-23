import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@/lib/router-compat';
import { useAuth } from '@/contexts/AuthContext';
import { useModeratorRole } from '@/hooks/useModeratorRole';
import { supabase } from '@/integrations/supabase/client';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import MembershipApplicationsPanel from '@/components/admin/MembershipApplicationsPanel';
import { toast } from 'sonner';

const MembershipReview = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { isOwner, isAdmin, loading: roleLoading } = useModeratorRole();
  const [tierOwner, setTierOwner] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const check = async () => {
      if (!user) return;
      const { data } = await supabase.from('profiles').select('tier').eq('user_id', user.id).single();
      setTierOwner(data?.tier === 'owner');
      setChecking(false);
    };
    if (!authLoading && user) check();
    else if (!authLoading && !user) navigate('/auth');
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!authLoading && !roleLoading && !checking && user) {
      if (!isOwner && !isAdmin && !tierOwner) {
        toast.error('Reserved for the House. Membership review access required.');
        navigate('/admin');
      }
    }
  }, [authLoading, roleLoading, checking, isOwner, isAdmin, tierOwner, user, navigate]);

  if (authLoading || roleLoading || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-[#9C7E4E]" />
      </div>
    );
  }

  if (!user || (!isOwner && !isAdmin && !tierOwner)) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-[#9C7E4E]/15 bg-background/85 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/owner">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-[#9C7E4E]">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Owner Dashboard
              </Button>
            </Link>
            <VoidLogo />
          </div>
          <Badge variant="outline" className="border-[#9C7E4E]/40 text-[#9C7E4E] tracking-widest text-[10px]">
            <Sparkles className="h-3 w-3 mr-1.5" />
            Membership Review
          </Badge>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.45em] text-[#9C7E4E]/70 mb-4">— The House Reviews</p>
          <h1 className="text-4xl md:text-5xl font-display tracking-tight text-foreground">
            Membership Review Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-4 italic max-w-xl mx-auto">
            Read each letter with care. Membership is granted to those who value excellence, creativity, and intentional living.
          </p>
        </div>

        <MembershipApplicationsPanel />
      </main>
    </div>
  );
};

export default MembershipReview;
