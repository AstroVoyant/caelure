import { useRef, useState, useEffect } from 'react';

interface VideoBackgroundProps {
  videoUrl?: string | undefined;
  imageUrl?: string | undefined;
  fallbackImage?: string | undefined;
  muted?: boolean | undefined;
  syncWithAudio?: HTMLAudioElement | null | undefined;
}

const VideoBackground = ({ videoUrl, imageUrl, fallbackImage, muted = true, syncWithAudio }: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  }, []);

  // Audio-Video sync effect
  useEffect(() => {
    if (!syncWithAudio || !videoRef.current) return;
    
    const video = videoRef.current;
    const audio = syncWithAudio;
    
    const syncVideoToAudio = () => {
      // Sync video time with audio time
      const timeDiff = Math.abs(video.currentTime - audio.currentTime);
      if (timeDiff > 0.3) {
        video.currentTime = audio.currentTime;
      }
    };
    
    const handleAudioPlay = () => {
      video.play().catch(console.error);
    };
    
    const handleAudioPause = () => {
      video.pause();
    };
    
    const handleAudioSeeked = () => {
      video.currentTime = audio.currentTime;
    };
    
    audio.addEventListener('play', handleAudioPlay);
    audio.addEventListener('pause', handleAudioPause);
    audio.addEventListener('seeked', handleAudioSeeked);
    audio.addEventListener('timeupdate', syncVideoToAudio);
    
    return () => {
      audio.removeEventListener('play', handleAudioPlay);
      audio.removeEventListener('pause', handleAudioPause);
      audio.removeEventListener('seeked', handleAudioSeeked);
      audio.removeEventListener('timeupdate', syncVideoToAudio);
    };
  }, [syncWithAudio]);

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
