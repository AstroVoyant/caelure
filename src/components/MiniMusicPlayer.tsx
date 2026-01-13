import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface MiniMusicPlayerProps {
  audioUrl?: string;
  trackName?: string;
  autoPlay?: boolean;
  onAudioRef?: (ref: HTMLAudioElement | null) => void;
}

const MiniMusicPlayer = ({ audioUrl, trackName = "♪", autoPlay = true, onAudioRef }: MiniMusicPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;
    
    // Expose audio ref to parent for video sync
    if (onAudioRef) {
      onAudioRef(audio);
    }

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
      // Clean up ref on unmount
      if (onAudioRef) {
        onAudioRef(null);
      }
    };
  }, [audioUrl, autoPlay, onAudioRef]);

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
      
      <div 
        className="flex items-center gap-2 group hover:pr-4 transition-all duration-300 rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, hsl(240 20% 10% / 0.8), hsl(240 20% 8% / 0.9))',
          backdropFilter: 'blur(20px)',
          border: '1px solid hsl(240 15% 25% / 0.4)',
          boxShadow: '0 8px 32px hsl(0 0% 0% / 0.4)',
          padding: '0.5rem',
        }}
      >
        {/* Animated disc - using inline styles to prevent black square */}
        <button
          onClick={togglePlay}
          className={`relative h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 ${isPlaying ? 'animate-spin-slow' : ''}`}
          style={{ 
            background: 'linear-gradient(135deg, hsl(270 80% 60%), hsl(200 100% 60%))',
            animationDuration: '3s',
          }}
        >
          <div 
            className="absolute inset-1 rounded-full flex items-center justify-center"
            style={{ background: 'hsl(240 20% 8% / 0.85)' }}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" style={{ color: 'hsl(270 80% 60%)' }} />
            ) : (
              <Play className="h-4 w-4 ml-0.5" style={{ color: 'hsl(270 80% 60%)' }} />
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
            className="h-6 w-6 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'hsl(240 15% 15% / 0.9)' }}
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
            <div 
              className="w-0.5 rounded-full animate-music-bar-1" 
              style={{ background: 'hsl(270 80% 60%)' }}
            />
            <div 
              className="w-0.5 rounded-full animate-music-bar-2" 
              style={{ background: 'hsl(270 80% 60%)' }}
            />
            <div 
              className="w-0.5 rounded-full animate-music-bar-3" 
              style={{ background: 'hsl(270 80% 60%)' }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default MiniMusicPlayer;
