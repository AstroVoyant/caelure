import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ProfileCardProps {
  name: string;
  bio: string;
  avatarUrl?: string;
  onAvatarChange?: (file: File) => void;
  editable?: boolean;
}

const ProfileCard = ({ 
  name, 
  bio, 
  avatarUrl, 
  onAvatarChange,
  editable = false 
}: ProfileCardProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onAvatarChange?.(file);
    }
  };

  const displayUrl = previewUrl || avatarUrl;

  return (
    <div className="flex flex-col items-center text-center animate-scale-in">
      {/* Avatar */}
      <div className="relative group mb-6">
        <div className="relative h-32 w-32 rounded-full overflow-hidden gradient-border animate-pulse-glow">
          {displayUrl ? (
            <img 
              src={displayUrl} 
              alt={name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-void flex items-center justify-center">
              <span className="text-4xl font-display font-bold text-foreground">
                {name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>
        
        {/* Edit overlay */}
        {editable && (
          <label className="absolute inset-0 flex items-center justify-center rounded-full bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
            <Camera className="h-8 w-8 text-foreground" />
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        )}
        
        {/* Glow ring */}
        <div className="absolute -inset-1 rounded-full bg-primary text-primary-foreground opacity-30 blur-md -z-10" />
      </div>

      {/* Name */}
      <h1 className="font-display text-3xl font-bold text-foreground mb-2 glow-text">
        {name}
      </h1>

      {/* Bio */}
      <p className="text-muted-foreground text-lg max-w-xs leading-relaxed">
        {bio}
      </p>
    </div>
  );
};

export default ProfileCard;
