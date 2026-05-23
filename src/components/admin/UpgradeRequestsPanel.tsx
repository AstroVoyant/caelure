import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Check, X, Crown, Gem } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

interface UpgradeRequest {
  id: string;
  user_id: string;
  requested_tier: 'premium' | 'premium_plus';
  payment_method: string;
  payment_reference: string;
  amount: number;
  currency: string;
  notes: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  profile?: { display_name: string; username: string | null };
}

const UpgradeRequestsPanel = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<UpgradeRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState<string | null>(null);

  const fetchRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('tier_upgrade_requests')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      toast({ title: 'Failed to load requests', description: error.message, variant: 'destructive' });
      setLoading(false);
      return;
    }
    const requests = (data || []) as UpgradeRequest[];
    const userIds = [...new Set(requests.map((r) => r.user_id))];
    const { data: profiles } = await supabase
      .from('profiles')
      .select('user_id, display_name, username')
      .in('user_id', userIds);
    const profileMap = new Map((profiles || []).map((p) => [p.user_id, p]));
    setRequests(requests.map((r) => ({ ...r, profile: profileMap.get(r.user_id) as any })));
    setLoading(false);
  };

  useEffect(() => { fetchRequests(); }, []);

  const approve = async (req: UpgradeRequest) => {
    if (!user) return;
    setActing(req.id);
    try {
      const { error: tierError } = await supabase
        .from('profiles')
        .update({ tier: req.requested_tier })
        .eq('user_id', req.user_id);
      if (tierError) throw tierError;
      const { error: reqError } = await supabase
        .from('tier_upgrade_requests')
        .update({ status: 'approved', reviewed_by: user.id, reviewed_at: new Date().toISOString() })
        .eq('id', req.id);
      if (reqError) throw reqError;
      toast({ title: 'Membership activated', description: `Upgraded to ${req.requested_tier}.` });
      fetchRequests();
    } catch (err: any) {
      toast({ title: 'Approval failed', description: err.message, variant: 'destructive' });
    } finally {
      setActing(null);
    }
  };

  const reject = async (req: UpgradeRequest) => {
    if (!user) return;
    setActing(req.id);
    const { error } = await supabase
      .from('tier_upgrade_requests')
      .update({ status: 'rejected', reviewed_by: user.id, reviewed_at: new Date().toISOString() })
      .eq('id', req.id);
    if (error) toast({ title: 'Rejection failed', description: error.message, variant: 'destructive' });
    else { toast({ title: 'Request rejected' }); fetchRequests(); }
    setActing(null);
  };

  const pending = requests.filter((r) => r.status === 'pending');
  const reviewed = requests.filter((r) => r.status !== 'pending');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Membership Payment Requests</CardTitle>
        <CardDescription>Verify member payments and activate Premium / Premium Plus.</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : (
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold mb-3 text-foreground">Pending ({pending.length})</h3>
              {pending.length === 0 ? (
                <p className="text-sm text-muted-foreground">No pending requests.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Tier</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Reference</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pending.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell>
                          <div className="font-medium">{r.profile?.display_name || '—'}</div>
                          <div className="text-xs text-muted-foreground">@{r.profile?.username || '—'}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="gap-1">
                            {r.requested_tier === 'premium' ? <Gem className="h-3 w-3" /> : <Crown className="h-3 w-3" />}
                            {r.requested_tier === 'premium' ? 'Premium' : 'Premium+'}
                          </Badge>
                        </TableCell>
                        <TableCell>₹{r.amount}</TableCell>
                        <TableCell className="capitalize">{r.payment_method}</TableCell>
                        <TableCell className="font-mono text-xs">{r.payment_reference}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" onClick={() => approve(r)} disabled={acting === r.id}>
                              {acting === r.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => reject(r)} disabled={acting === r.id}>
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>

            {reviewed.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-3 text-foreground">Recent ({reviewed.length})</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Tier</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Reference</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reviewed.slice(0, 20).map((r) => (
                      <TableRow key={r.id}>
                        <TableCell>{r.profile?.display_name || '—'}</TableCell>
                        <TableCell className="capitalize">{r.requested_tier.replace('_', ' ')}</TableCell>
                        <TableCell>
                          <Badge variant={r.status === 'approved' ? 'default' : 'destructive'}>{r.status}</Badge>
                        </TableCell>
                        <TableCell className="font-mono text-xs">{r.payment_reference}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UpgradeRequestsPanel;
