import { ShieldX, ArrowLeft } from 'lucide-react';
import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import VoidLogo from './VoidLogo';

interface SuspendedPageProps {
  reason?: string | null | undefined;
}

const SuspendedPage = ({ reason }: SuspendedPageProps) => {
  return (
    <div className="min-h-screen void-pattern flex flex-col items-center justify-center p-4">
      <div className="glass-card max-w-md w-full p-8 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-destructive/20 flex items-center justify-center">
          <ShieldX className="h-10 w-10 text-destructive" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-display font-bold text-foreground">
            This Page is Suspended
          </h1>
          <p className="text-muted-foreground">
            This profile has been suspended due to a violation of our community guidelines.
          </p>
          {reason && (
            <p className="text-sm text-muted-foreground/70 mt-4 p-3 bg-secondary rounded-lg">
              Reason: {reason}
            </p>
          )}
        </div>
        
        <div className="pt-4 space-y-3">
          <Link to="/">
            <Button variant="outline" className="w-full gap-2">
              <ArrowLeft className="h-4 w-4" />
              Go to Homepage
            </Button>
          </Link>
          
          <p className="text-xs text-muted-foreground">
            If you believe this is a mistake, please contact support.
          </p>
        </div>
        
        <div className="pt-6 border-t border-border/50">
          <VoidLogo />
        </div>
      </div>
    </div>
  );
};

export default SuspendedPage;
