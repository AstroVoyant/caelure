import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Flag, Loader2, Music } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ReportButtonProps {
  profileId: string;
  musicUrl?: string | null;
  className?: string;
}

const reportReasons = [
  { value: 'spam', label: 'Spam or misleading' },
  { value: 'harassment', label: 'Harassment or bullying' },
  { value: 'inappropriate', label: 'Inappropriate content' },
  { value: 'impersonation', label: 'Impersonation' },
  { value: 'scam', label: 'Scam or fraud' },
  { value: 'other', label: 'Other' },
];

const ReportButton = ({ profileId, musicUrl, className = '' }: ReportButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('report');
  
  // Standard report fields
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Copyright takedown fields
  const [claimantName, setClaimantName] = useState('');
  const [claimantEmail, setClaimantEmail] = useState('');
  const [originalWorkUrl, setOriginalWorkUrl] = useState('');
  const [copyrightDescription, setCopyrightDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !reason) {
      toast({ title: 'Please fill in required fields', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('reports').insert({
        profile_id: profileId,
        reporter_email: email,
        reason,
        description: description || null,
      });

      if (error) throw error;

      toast({ title: 'Report submitted successfully. Our team will review it.' });
      setIsOpen(false);
      setEmail('');
      setReason('');
      setDescription('');
    } catch (error) {
      console.error('Error submitting report:', error);
      toast({ title: 'Failed to submit report', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyrightSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!claimantName || !claimantEmail) {
      toast({ title: 'Please fill in required fields', variant: 'destructive' });
      return;
    }

    if (!musicUrl) {
      toast({ title: 'No music found on this profile', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('copyright_takedowns').insert({
        profile_id: profileId,
        music_url: musicUrl,
        claimant_name: claimantName,
        claimant_email: claimantEmail,
        original_work_url: originalWorkUrl || null,
        description: copyrightDescription || null,
      });

      if (error) throw error;

      toast({ 
        title: 'Copyright takedown request submitted', 
        description: 'Our team will review your claim within 24-48 hours.' 
      });
      setIsOpen(false);
      setClaimantName('');
      setClaimantEmail('');
      setOriginalWorkUrl('');
      setCopyrightDescription('');
    } catch (error) {
      console.error('Error submitting copyright takedown:', error);
      toast({ title: 'Failed to submit takedown request', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className={`text-muted-foreground hover:text-destructive ${className}`}
        >
          <Flag className="h-4 w-4 mr-1" />
          Report
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Report Profile</DialogTitle>
          <DialogDescription>
            Help us keep Élanor Caelure safe. Reports are reviewed by our moderation team.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="report">General Report</TabsTrigger>
            <TabsTrigger value="copyright" disabled={!musicUrl}>
              <Music className="h-3 w-3 mr-1" />
              Copyright
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="report" className="mt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Your Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="bg-secondary"
                />
                <p className="text-xs text-muted-foreground">
                  We'll notify you when we take action.
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="reason">Reason *</Label>
                <Select value={reason} onValueChange={setReason} required>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportReasons.map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Additional Details</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide any additional context..."
                  className="bg-secondary resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-2 justify-end">
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="bg-destructive hover:bg-destructive/90">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Report'
                  )}
                </Button>
              </div>
            </form>
          </TabsContent>
          
          <TabsContent value="copyright" className="mt-4">
            <form onSubmit={handleCopyrightSubmit} className="space-y-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-sm">
                <p className="text-amber-400 font-medium mb-1">Content Takedown Request</p>
                <p className="text-muted-foreground text-xs">
                  Submit this form if you believe this profile uses your original content without permission. 
                  Governed under the Information Technology Act, 2000.
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="claimant-name">Your Full Legal Name *</Label>
                <Input
                  id="claimant-name"
                  value={claimantName}
                  onChange={(e) => setClaimantName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="bg-secondary"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="claimant-email">Your Email *</Label>
                <Input
                  id="claimant-email"
                  type="email"
                  value={claimantEmail}
                  onChange={(e) => setClaimantEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="bg-secondary"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="original-url">Link to Your Original Work</Label>
                <Input
                  id="original-url"
                  type="url"
                  value={originalWorkUrl}
                  onChange={(e) => setOriginalWorkUrl(e.target.value)}
                  placeholder="https://spotify.com/track/..."
                  className="bg-secondary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="copyright-description">Description of Claim</Label>
                <Textarea
                  id="copyright-description"
                  value={copyrightDescription}
                  onChange={(e) => setCopyrightDescription(e.target.value)}
                  placeholder="Describe your copyright claim..."
                  className="bg-secondary resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-2 justify-end">
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="bg-destructive hover:bg-destructive/90">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Takedown'
                  )}
                </Button>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default ReportButton;
