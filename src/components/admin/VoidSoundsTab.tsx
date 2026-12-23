import { useState } from 'react';
import { useNavigate } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/hooks/use-toast';
import { Music, Upload, Trash2, Loader2, ExternalLink } from 'lucide-react';
import { useMediaUpload } from '@/hooks/useMediaUpload';
import MusicLibraryWithArtists from './MusicLibraryWithArtists';
import type { Profile } from '@/types/database';

interface VoidSoundsTabProps {
  profile: Profile;
  onUpdateProfile: (updates: Partial<Profile>) => void;
}

const VoidSoundsTab = ({ profile, onUpdateProfile }: VoidSoundsTabProps) => {
  const navigate = useNavigate();
  const { uploadFile, uploading } = useMediaUpload();
  const [activeSection, setActiveSection] = useState<'library' | 'upload' | 'url'>('library');

  const handleMusicUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadFile(file, 'music');
    if (url) {
      onUpdateProfile({ music_url: url });
    }
  };

  const handleRemoveMusic = () => {
    onUpdateProfile({ music_url: null });
    toast({ title: 'Music removed from profile' });
  };

  const handleSelectFromLibrary = (url: string) => {
    onUpdateProfile({ music_url: url });
    toast({ title: 'Music selected!' });
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
            <Music className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-display font-semibold text-foreground">Le Conservatoire</h2>
            <p className="text-sm text-muted-foreground">Add background music to your profile</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate('/voidsounds')}
            className="gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            Browse Artists
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/voidsounds?apply=true')}
            className="gap-2 border-primary/50 text-primary hover:bg-primary/10"
          >
            <Music className="h-4 w-4" />
            Apply as Artist
          </Button>
        </div>
      </div>

      {/* Current Music Status */}
      {profile.music_url && (
        <div className="bg-secondary/50 rounded-lg p-4 border border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Music className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Current Track</p>
                <p className="text-sm text-muted-foreground truncate max-w-[200px]">
                  {profile.music_url.split('/').pop()}
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleRemoveMusic}
              className="gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </Button>
          </div>
          {/* Removed audio preview - streaming only */}
        </div>
      )}

      {/* Video Audio Toggle */}
      {profile.video_background_url && (
        <div className="flex items-center justify-between py-3 border-b border-border/50">
          <div className="space-y-0.5">
            <Label className="text-base">Use Video Audio</Label>
            <p className="text-sm text-muted-foreground">
              Play audio from your video background instead of separate music
            </p>
          </div>
          <Switch
            checked={profile.use_video_audio || false}
            onCheckedChange={(checked) => onUpdateProfile({ use_video_audio: checked })}
          />
        </div>
      )}

      {/* Section Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeSection === 'library' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveSection('library')}
        >
          <Music className="h-4 w-4 mr-2" />
          Browse Library
        </Button>
        <Button
          variant={activeSection === 'upload' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveSection('upload')}
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload
        </Button>
      </div>

      {/* Music Library Section */}
      {activeSection === 'library' && (
        <MusicLibraryWithArtists
          onSelectTrack={handleSelectFromLibrary}
          currentTrackUrl={profile.music_url || undefined}
        />
      )}

      {/* Upload Section */}
      {activeSection === 'upload' && (
        <div className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
            <Input
              type="file"
              accept="audio/*"
              onChange={handleMusicUpload}
              disabled={uploading}
              className="hidden"
              id="music-upload"
            />
            <Label 
              htmlFor="music-upload" 
              className="cursor-pointer flex flex-col items-center gap-3"
            >
              {uploading ? (
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              ) : (
                <Upload className="h-10 w-10 text-muted-foreground" />
              )}
              <div>
                <p className="font-medium text-foreground">
                  {uploading ? 'Uploading...' : 'Click to upload music'}
                </p>
                <p className="text-sm text-muted-foreground">
                  MP3, WAV, OGG up to 10MB
                </p>
              </div>
            </Label>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-2">⚠️ Copyright Notice</p>
            <p>
              Only upload music you have the rights to use. Using copyrighted music 
              without permission may result in your profile being suspended.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoidSoundsTab;
