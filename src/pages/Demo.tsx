import { Link } from '@/lib/router-compat';
import VideoBackground from '@/components/VideoBackground';
import Seo from '@/components/Seo';
import ProfileCard from '@/components/ProfileCard';
import SocialLink from '@/components/SocialLink';
import VoidLogo from '@/components/VoidLogo';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import demoAvatar from '@/assets/demo-avatar.jpg';

const demoProfile = {
  name: "Alex Rivera",
  bio: "Digital creator & developer. Building the future, one pixel at a time.",
  avatarUrl: demoAvatar,
};

const demoLinks = [
  { id: '1', platform: "twitter", url: "https://twitter.com", label: "Follow on X" },
  { id: '2', platform: "instagram", url: "https://instagram.com", label: "Instagram" },
  { id: '3', platform: "youtube", url: "https://youtube.com", label: "YouTube Channel" },
  { id: '4', platform: "github", url: "https://github.com", label: "GitHub" },
  { id: '5', platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  { id: '6', platform: "spotify", url: "https://spotify.com", label: "Spotify Playlist" },
  { id: '7', platform: "discord", url: "https://discord.com", label: "Join Discord" },
  { id: '8', platform: "website", url: "https://example.com", label: "My Website" },
];

const Demo = () => {
  return (
    <>
      <Seo title="Live Demo | Élanor Caelure" description="Interactive demo of a Élanor Caelure profile with theme, music, and links." path="/demo" />
    <div className="relative min-h-screen flex flex-col theme-void">
      <VideoBackground />

      {/* Back Button */}
      <div className="absolute top-4 left-4 z-20">
        <Link to="/">
          <Button variant="ghost" size="sm" className="bg-background/20 backdrop-blur-sm hover:bg-background/40">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </Link>
      </div>

      {/* CTA Button */}
      <div className="absolute top-4 right-4 z-20">
        <Link to="/auth">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Create Your Own
          </Button>
        </Link>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-8 md:py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="flex justify-center mb-8">
            <VoidLogo />
          </div>

          <div className="mb-8">
            <ProfileCard 
              name={demoProfile.name}
              bio={demoProfile.bio}
              avatarUrl={demoProfile.avatarUrl}
              editable={false}
            />
          </div>

          <div className="space-y-3 stagger-children">
            {demoLinks.map((link, index) => (
              <SocialLink
                key={link.id}
                platform={link.platform}
                url={link.url}
                label={link.label}
                theme="void"
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/auth">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Create your own Void Links page
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  </>
  );
};

export default Demo;