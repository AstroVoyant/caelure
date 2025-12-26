import { useState } from 'react';
import VideoBackground from '@/components/VideoBackground';
import MusicPlayer from '@/components/MusicPlayer';
import ProfileCard from '@/components/ProfileCard';
import SocialLink from '@/components/SocialLink';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import demoAvatar from '@/assets/demo-avatar.jpg';

// Demo data - in a real app this would come from a database
const demoProfile = {
  name: "Alex Rivera",
  bio: "Digital creator & developer. Building the future, one pixel at a time.",
  avatarUrl: demoAvatar,
};

const demoLinks = [
  { platform: "twitter", url: "https://twitter.com", label: "Follow on X" },
  { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
  { platform: "youtube", url: "https://youtube.com", label: "YouTube Channel" },
  { platform: "github", url: "https://github.com", label: "GitHub" },
  { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  { platform: "spotify", url: "https://spotify.com", label: "Spotify Playlist" },
  { platform: "discord", url: "https://discord.com", label: "Join Discord" },
  { platform: "website", url: "https://example.com", label: "My Website" },
];

// Optional: Demo music and video URLs (these would be user-uploaded in production)
const demoMedia = {
  videoUrl: undefined, // User can add their own video URL
  musicUrl: undefined, // User can add their own music URL
  musicTrack: "Lofi Dreams",
  musicArtist: "Chill Beats",
};

const Index = () => {
  const [profile, setProfile] = useState(demoProfile);

  const handleAvatarChange = (file: File) => {
    // In a real app, this would upload to storage
    console.log('Avatar changed:', file.name);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Video/Image Background */}
      <VideoBackground 
        videoUrl={demoMedia.videoUrl}
      />

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        <div className="w-full max-w-md mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <VoidLogo />
          </div>

          {/* Profile Card */}
          <div className="mb-8">
            <ProfileCard 
              name={profile.name}
              bio={profile.bio}
              avatarUrl={profile.avatarUrl}
              onAvatarChange={handleAvatarChange}
              editable={true}
            />
          </div>

          {/* Music Player */}
          {demoMedia.musicUrl && (
            <div className="mb-6">
              <MusicPlayer 
                audioUrl={demoMedia.musicUrl}
                trackName={demoMedia.musicTrack}
                artistName={demoMedia.musicArtist}
              />
            </div>
          )}

          {/* Social Links */}
          <div className="space-y-3 stagger-children">
            {demoLinks.map((link, index) => (
              <SocialLink
                key={index}
                platform={link.platform}
                url={link.url}
                label={link.label}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
