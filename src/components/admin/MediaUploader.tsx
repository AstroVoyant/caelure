import { useState, useRef } from 'react';
import { Profile } from '@/types/database';
import { useMediaUpload } from '@/hooks/useMediaUpload';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, X, Play, Pause, Loader2, Music, Link, Image, Video, FileCheck } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface MediaUploaderProps {
  profile: Profile;
  onUpdateProfile: (updates: Partial<Profile>) => void;
}

const MediaUploader = ({ profile, onUpdateProfile }: MediaUploaderProps) => {
  const { user } = useAuth();
  const { uploadFile, uploading } = useMediaUpload();
  
  // Avatar
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  
  // Video background
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  
  // Image background
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  // Music
  const [musicPreview, setMusicPreview] = useState<string | null>(null);
  const [musicFile, setMusicFile] = useState<File | null>(null);
  const [musicUrl, setMusicUrl] = useState(profile.music_url || '');
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  
  // Copyright confirmation
  const [copyrightConfirmed, setCopyrightConfirmed] = useState(false);

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    setPreview: (url: string | null) => void,
    setFile: (file: File | null) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFile(file);
    }
  };

  const handleSaveAvatar = async () => {
    if (!avatarFile) return;
    const url = await uploadFile(avatarFile, 'avatars');
    if (url) {
      onUpdateProfile({ avatar_url: url });
      setAvatarPreview(null);
      setAvatarFile(null);
    }
  };

  const handleSaveVideo = async () => {
    if (!videoFile) return;
    const url = await uploadFile(videoFile, 'backgrounds');
    if (url) {
      onUpdateProfile({ video_background_url: url, image_background_url: null });
      setVideoPreview(null);
      setVideoFile(null);
    }
  };

  const handleSaveImage = async () => {
    if (!imageFile) return;
    const url = await uploadFile(imageFile, 'backgrounds');
    if (url) {
      onUpdateProfile({ image_background_url: url, video_background_url: null });
      setImagePreview(null);
      setImageFile(null);
    }
  };

  const handleSaveMusic = async () => {
    if (!musicFile || !user) return;
    
    if (!copyrightConfirmed) {
      toast({ 
        title: 'Copyright confirmation required', 
        description: 'Please confirm you have the rights to use this music',
        variant: 'destructive' 
      });
      return;
    }
    
    const url = await uploadFile(musicFile, 'music');
    if (url) {
      // Log copyright confirmation
      await supabase.from('copyright_confirmations').insert({
        user_id: user.id,
        profile_id: profile.id,
        music_url: url,
        file_name: musicFile.name,
        user_agent: navigator.userAgent,
      });
      
      onUpdateProfile({ music_url: url });
      setMusicPreview(null);
      setMusicFile(null);
      setMusicUrl(url);
      setCopyrightConfirmed(false);
      toast({ title: 'Music uploaded with copyright confirmation logged' });
    }
  };

  const handleSaveMusicUrl = () => {
    if (!musicUrl.trim()) {
      toast({ title: 'Please enter a music URL', variant: 'destructive' });
      return;
    }
    try {
      new URL(musicUrl);
      onUpdateProfile({ music_url: musicUrl });
      toast({ title: 'Music URL saved!' });
    } catch {
      toast({ title: 'Please enter a valid URL', variant: 'destructive' });
    }
  };

  const toggleVideoPreview = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const toggleMusicPreview = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const clearPreview = (
    setPreview: (url: string | null) => void,
    setFile: (file: File | null) => void
  ) => {
    setPreview(null);
    setFile(null);
  };

  return (
    <div className="space-y-8">
      {/* Avatar Upload */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-display font-semibold text-foreground mb-4">Profile Picture</h3>
        
        <div className="flex items-start gap-6">
          <div className="relative h-24 w-24 rounded-full overflow-hidden bg-secondary">
            {(avatarPreview || profile.avatar_url) ? (
              <img 
                src={avatarPreview || profile.avatar_url || ''} 
                alt="Avatar" 
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                <Upload className="h-8 w-8" />
              </div>
            )}
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <Label htmlFor="avatar" className="cursor-pointer">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors">
                  <Upload className="h-4 w-4" />
                  Choose Image
                </div>
              </Label>
              <input
                id="avatar"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileSelect(e, setAvatarPreview, setAvatarFile)}
                className="hidden"
              />
            </div>
            
            {avatarPreview && (
              <div className="flex gap-2">
                <Button onClick={handleSaveAvatar} disabled={uploading} className="bg-primary text-primary-foreground">
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
                </Button>
                <Button variant="ghost" onClick={() => clearPreview(setAvatarPreview, setAvatarFile)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Background Type Selector */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-display font-semibold text-foreground mb-4">Background</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => {/* Switch to video mode */}}
            className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
              profile.video_background_url && !profile.image_background_url
                ? 'border-primary bg-primary/10'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <Video className="h-8 w-8" />
            <span className="text-sm">Video/GIF</span>
          </button>
          <button
            onClick={() => {/* Switch to image mode */}}
            className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
              profile.image_background_url && !profile.video_background_url
                ? 'border-primary bg-primary/10'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <Image className="h-8 w-8" />
            <span className="text-sm">Image</span>
          </button>
        </div>

        {/* Video Background */}
        <div className="space-y-4 mb-6">
          <Label className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            Video/GIF Background
          </Label>
          
          {(videoPreview || profile.video_background_url) && (
            <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary">
              <video
                ref={videoRef}
                src={videoPreview || profile.video_background_url || ''}
                className="h-full w-full object-cover"
                loop
                muted
              />
              <button
                onClick={toggleVideoPreview}
                className="absolute inset-0 flex items-center justify-center bg-background/30 hover:bg-background/40 transition-colors"
              >
                {isVideoPlaying ? (
                  <Pause className="h-12 w-12 text-foreground" />
                ) : (
                  <Play className="h-12 w-12 text-foreground" />
                )}
              </button>
            </div>
          )}
          
          <div className="flex items-center gap-4">
            <Label htmlFor="video" className="cursor-pointer">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors">
                <Upload className="h-4 w-4" />
                Upload Video/GIF
              </div>
            </Label>
            <input
              id="video"
              type="file"
              accept="video/*,.gif"
              onChange={(e) => handleFileSelect(e, setVideoPreview, setVideoFile)}
              className="hidden"
            />
            
            {videoPreview && (
              <>
                <Button onClick={handleSaveVideo} disabled={uploading} className="bg-primary text-primary-foreground">
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
                </Button>
                <Button variant="ghost" onClick={() => clearPreview(setVideoPreview, setVideoFile)}>
                  Cancel
                </Button>
              </>
            )}
            
            {profile.video_background_url && !videoPreview && (
              <Button 
                variant="ghost" 
                onClick={() => onUpdateProfile({ video_background_url: null })}
                className="text-destructive"
              >
                <X className="h-4 w-4 mr-1" />
                Remove
              </Button>
            )}
          </div>
        </div>

        {/* Image Background */}
        <div className="space-y-4 border-t border-border/50 pt-6">
          <Label className="flex items-center gap-2">
            <Image className="h-4 w-4" />
            Image Background
          </Label>
          
          {(imagePreview || profile.image_background_url) && (
            <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary">
              <img
                src={imagePreview || profile.image_background_url || ''}
                alt="Background"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          
          <div className="flex items-center gap-4">
            <Label htmlFor="image-bg" className="cursor-pointer">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors">
                <Upload className="h-4 w-4" />
                Upload Image
              </div>
            </Label>
            <input
              id="image-bg"
              type="file"
              accept="image/*"
              onChange={(e) => handleFileSelect(e, setImagePreview, setImageFile)}
              className="hidden"
            />
            
            {imagePreview && (
              <>
                <Button onClick={handleSaveImage} disabled={uploading} className="bg-primary text-primary-foreground">
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
                </Button>
                <Button variant="ghost" onClick={() => clearPreview(setImagePreview, setImageFile)}>
                  Cancel
                </Button>
              </>
            )}
            
            {profile.image_background_url && !imagePreview && (
              <Button 
                variant="ghost" 
                onClick={() => onUpdateProfile({ image_background_url: null })}
                className="text-destructive"
              >
                <X className="h-4 w-4 mr-1" />
                Remove
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Music Section */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-display font-semibold text-foreground mb-4">Background Music</h3>
        
        {/* Video Audio Toggle */}
        {profile.video_background_url && (
          <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg mb-6">
            <div>
              <Label className="text-foreground">Use Video Audio</Label>
              <p className="text-sm text-muted-foreground">Play audio from your background video</p>
            </div>
            <Switch
              checked={profile.use_video_audio}
              onCheckedChange={(checked) => onUpdateProfile({ use_video_audio: checked })}
            />
          </div>
        )}

        {/* Music URL Input */}
        <div className="space-y-4 mb-6">
          <Label className="flex items-center gap-2">
            <Link className="h-4 w-4" />
            Music URL
          </Label>
          <div className="flex gap-2">
            <Input
              value={musicUrl}
              onChange={(e) => setMusicUrl(e.target.value)}
              placeholder="https://example.com/music.mp3"
              className="bg-secondary flex-1"
            />
            <Button onClick={handleSaveMusicUrl} variant="secondary">
              Save URL
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Enter a direct link to an audio file (MP3, WAV, etc.)
          </p>
        </div>
        
        {/* Or Upload */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or upload a file</span>
          </div>
        </div>

        <div className="space-y-4 mt-6">
          {(musicPreview || (profile.music_url && !profile.use_video_audio)) && (
            <div className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
              <audio ref={audioRef} src={musicPreview || profile.music_url || ''} />
              <button
                onClick={toggleMusicPreview}
                className="h-12 w-12 rounded-full bg-primary flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                {isMusicPlaying ? (
                  <Pause className="h-6 w-6 text-primary-foreground" />
                ) : (
                  <Play className="h-6 w-6 text-primary-foreground ml-1" />
                )}
              </button>
              <div className="flex-1">
                <p className="text-sm text-foreground">
                  {musicFile?.name || 'Current track'}
                </p>
                <p className="text-xs text-muted-foreground">
                  Click to preview
                </p>
              </div>
            </div>
          )}
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Label htmlFor="music" className="cursor-pointer">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors">
                  <Music className="h-4 w-4" />
                  Upload Audio
                </div>
              </Label>
              <input
                id="music"
                type="file"
                accept="audio/*"
                onChange={(e) => {
                  handleFileSelect(e, setMusicPreview, setMusicFile);
                  setCopyrightConfirmed(false);
                }}
                className="hidden"
              />
            </div>
            
            {musicPreview && (
              <div className="space-y-4">
                {/* Copyright Confirmation Checkbox */}
                <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <Checkbox
                    id="copyright-confirm"
                    checked={copyrightConfirmed}
                    onCheckedChange={(checked) => setCopyrightConfirmed(checked as boolean)}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <Label 
                      htmlFor="copyright-confirm" 
                      className="text-sm font-medium text-foreground cursor-pointer flex items-center gap-2"
                    >
                      <FileCheck className="h-4 w-4 text-amber-500" />
                      I confirm I own the rights to this music
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">
                      By checking this box, you confirm that you own or have obtained the necessary licenses 
                      to use this audio file. This confirmation will be logged as per the IT Act, 2000.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    onClick={handleSaveMusic} 
                    disabled={uploading || !copyrightConfirmed} 
                    className="bg-primary text-primary-foreground"
                  >
                    {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
                  </Button>
                  <Button variant="ghost" onClick={() => {
                    clearPreview(setMusicPreview, setMusicFile);
                    setCopyrightConfirmed(false);
                  }}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
            
            {profile.music_url && !musicPreview && (
              <Button 
                variant="ghost" 
                onClick={() => {
                  onUpdateProfile({ music_url: null });
                  setMusicUrl('');
                }}
                className="text-destructive"
              >
                <X className="h-4 w-4 mr-1" />
                Remove Music
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaUploader;
