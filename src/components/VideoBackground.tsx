import { useRef, useState, useEffect } from 'react';

interface VideoBackgroundProps {
  videoUrl?: string;
  imageUrl?: string;
  fallbackImage?: string;
  muted?: boolean;
}

const VideoBackground = ({ videoUrl, imageUrl, fallbackImage, muted = true }: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  }, []);

  const hasImageBg = imageUrl && !videoUrl;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Image background */}
      {hasImageBg && (
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-40"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      )}

      {/* Video layer */}
      {videoUrl && (
        <video
          ref={videoRef}
          autoPlay
          muted={muted}
          loop
          playsInline
          onLoadedData={() => setIsLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            isLoaded ? 'opacity-40' : 'opacity-0'
          }`}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}

      {/* Fallback gradient pattern */}
      {!videoUrl && !hasImageBg && (
        <div 
          className="absolute inset-0 void-pattern opacity-60"
          style={{
            backgroundImage: fallbackImage ? `url(${fallbackImage})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}

      {/* Overlay gradients for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background" />
      
      {/* Animated glow orbs */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-accent/10 blur-[80px] animate-float" style={{ animationDelay: '-3s' }} />
    </div>
  );
};

export default VideoBackground;
