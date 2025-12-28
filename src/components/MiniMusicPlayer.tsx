import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface MiniMusicPlayerProps {
  audioUrl?: string;
  trackName?: string;
  autoPlay?: boolean;
}

const MiniMusicPlayer = ({ audioUrl, trackName = "♪", autoPlay = true }: MiniMusicPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    // Try to autoplay (may be blocked by browser)
    if (autoPlay) {
      const attemptAutoplay = async () => {
        try {
          audio.volume = 0.5;
          await audio.play();
          setIsPlaying(true);
          setHasInteracted(true);
        } catch (error) {
          // Autoplay blocked, wait for user interaction
          console.log('Autoplay blocked, waiting for user interaction');
        }
      };
      attemptAutoplay();
    }

    // Handle play/pause state from audio events
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [audioUrl, autoPlay]);

  // Listen for any user interaction to enable autoplay
  useEffect(() => {
    if (hasInteracted) return;

    const enableAudio = async () => {
      const audio = audioRef.current;
      if (!audio || !audioUrl) return;
      
      try {
        audio.volume = 0.5;
        await audio.play();
        setIsPlaying(true);
        setHasInteracted(true);
      } catch (error) {
        console.log('Still blocked');
      }
    };

    const handleInteraction = () => {
      enableAudio();
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, [hasInteracted, audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!audioUrl) return null;

  return (
    <div className="fixed top-4 left-4 z-50 animate-fade-in">
      <audio ref={audioRef} src={audioUrl} loop preload="auto" />
      
      <div className="glass-card p-2 flex items-center gap-2 group hover:pr-4 transition-all duration-300">
        {/* Animated disc */}
        <button
          onClick={togglePlay}
          className={`relative h-10 w-10 rounded-full bg-gradient-glow flex items-center justify-center transition-all duration-300 hover:scale-105 ${isPlaying ? 'animate-spin-slow' : ''}`}
          style={{ animationDuration: '3s' }}
        >
          <div className="absolute inset-1 rounded-full bg-background/80 flex items-center justify-center">
            {isPlaying ? (
              <Pause className="h-4 w-4 text-primary" />
            ) : (
              <Play className="h-4 w-4 text-primary ml-0.5" />
            )}
          </div>
        </button>

        {/* Track info - shows on hover */}
        <div className="hidden group-hover:flex items-center gap-2 overflow-hidden">
          <span className="text-xs text-foreground whitespace-nowrap max-w-20 truncate">
            {trackName}
          </span>
          <button
            onClick={toggleMute}
            className="h-6 w-6 rounded-full bg-secondary/80 flex items-center justify-center hover:bg-secondary transition-colors"
          >
            {isMuted ? (
              <VolumeX className="h-3 w-3 text-muted-foreground" />
            ) : (
              <Volume2 className="h-3 w-3 text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Playing indicator */}
        {isPlaying && !isMuted && (
          <div className="flex items-end gap-0.5 h-4 group-hover:hidden">
            <div className="w-0.5 bg-primary animate-music-bar-1 rounded-full" />
            <div className="w-0.5 bg-primary animate-music-bar-2 rounded-full" />
            <div className="w-0.5 bg-primary animate-music-bar-3 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
};

export default MiniMusicPlayer;
