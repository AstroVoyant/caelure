import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Seo from '@/components/Seo';
import { Link } from 'react-router-dom';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { 
  Sparkles, Palette, Shield, Users, 
  Star, Crown, Music, Image, Video, 
  Link as LinkIcon, Eye, Settings, ArrowRight,
  ChevronDown, Wand2, Play, Pause, RotateCcw,
  Maximize, Minimize, Volume2, VolumeX
} from 'lucide-react';

const features = [
  { icon: Palette, title: 'Custom Themes', desc: '12+ stunning themes with unique effects', color: 'from-purple-500 to-pink-500' },
  { icon: Sparkles, title: 'Avatar Decorations', desc: 'Animated rings, particles & effects', color: 'from-cyan-500 to-blue-500' },
  { icon: Wand2, title: 'Name Animations', desc: 'Glowing, typing, gradient effects', color: 'from-amber-500 to-orange-500' },
  { icon: Video, title: 'Video Backgrounds', desc: 'Full-screen video & audio support', color: 'from-red-500 to-pink-500' },
  { icon: Music, title: 'Music Player', desc: 'Built-in audio player for your page', color: 'from-green-500 to-teal-500' },
  { icon: LinkIcon, title: 'Link Card Styles', desc: 'Pill, gradient, glass, neon & more', color: 'from-indigo-500 to-purple-500' },
  { icon: Image, title: 'Image Backgrounds', desc: 'Custom backgrounds for every tier', color: 'from-rose-500 to-red-500' },
  { icon: Eye, title: 'Greeting Messages', desc: 'Click-to-enter overlays', color: 'from-yellow-500 to-amber-500' },
];

const tiers = [
  { name: 'Free', color: 'from-gray-400 to-gray-600', features: ['Basic themes', '5 social links', 'Standard decorations'] },
  { name: 'Premium', color: 'from-purple-500 to-pink-500', features: ['All themes', '15 social links', 'Video backgrounds', 'Premium decorations'] },
  { name: 'Premium+', color: 'from-amber-400 to-orange-500', features: ['Everything in Premium', 'Priority support', 'Custom fonts', 'Page effects'] },
];

const themes = [
  { name: 'Void', class: 'bg-gradient-to-br from-gray-900 via-purple-900/20 to-black' },
  { name: 'Neon', class: 'bg-gradient-to-br from-black via-pink-900/30 to-cyan-900/30' },
  { name: 'Cyberpunk', class: 'bg-gradient-to-br from-yellow-900/30 via-black to-pink-900/30' },
  { name: 'Vaporwave', class: 'bg-gradient-to-br from-pink-500/30 via-purple-500/30 to-cyan-500/30' },
  { name: 'Aurora', class: 'bg-gradient-to-br from-green-900/30 via-blue-900/30 to-purple-900/30' },
  { name: 'Retro', class: 'bg-gradient-to-br from-orange-900/30 via-yellow-900/20 to-red-900/30' },
];

const sections = [
  { id: 'hero', label: 'Intro' },
  { id: 'features', label: 'Features' },
  { id: 'themes', label: 'Themes' },
  { id: 'tiers', label: 'Tiers' },
  { id: 'moderation', label: 'Moderation' },
  { id: 'demo', label: 'Demo' },
  { id: 'cta', label: 'Get Started' },
];

// Royalty-free ambient music URL (you can replace with your own)
const BACKGROUND_MUSIC_URL = 'https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3';

// Performance-optimized floating element - uses CSS animation instead of JS
const FloatingElement = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <div 
    className="animate-float"
    style={{ 
      animationDelay: `${delay}s`,
      willChange: 'transform',
    }}
  >
    {children}
  </div>
);

// Static orbs - no animation for better performance
const GlowingOrb = ({ color, size, left, top }: { color: string; size: number; left: string; top: string }) => (
  <div
    className={`absolute rounded-full ${color}`}
    style={{ 
      width: size, 
      height: size, 
      left, 
      top,
      filter: 'blur(80px)',
      opacity: 0.25,
      willChange: 'auto',
    }}
  />
);

const Showcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeTheme, setActiveTheme] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(50);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio(BACKGROUND_MUSIC_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = volume / 100;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100;
    }
  }, [volume, isMuted]);

  // Smooth continuous scroll using requestAnimationFrame for better performance
  const startContinuousScroll = useCallback(() => {
    let animationFrameId: number;
    let lastTime = performance.now();
    
    const scroll = (currentTime: number) => {
      if (!containerRef.current || !isPlaying) return;
      
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;
      
      const container = containerRef.current;
      const maxScroll = container.scrollHeight - container.clientHeight;
      const currentScroll = container.scrollTop;
      
      if (currentScroll >= maxScroll - 5) {
        // Reached the end, loop back to start
        container.scrollTop = 0;
      } else {
        // Smooth continuous scroll - speed adjusted for 60fps (~0.09px per ms = 1.5px per 16ms)
        container.scrollTop += (deltaTime * 0.09);
      }
      
      animationFrameId = requestAnimationFrame(scroll);
    };
    
    animationFrameId = requestAnimationFrame(scroll);
    
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    
    if (isPlaying) {
      cleanup = startContinuousScroll();
      if (audioRef.current) {
        audioRef.current.play().catch(console.error);
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
    
    return () => {
      if (cleanup) cleanup();
    };
  }, [isPlaying, startContinuousScroll]);

  // Feature and theme auto-rotation
  useEffect(() => {
    const featureInterval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 2000);

    const themeInterval = setInterval(() => {
      setActiveTheme((prev) => (prev + 1) % themes.length);
    }, 3000);

    return () => {
      clearInterval(featureInterval);
      clearInterval(themeInterval);
    };
  }, []);

  // Intersection observer to track current section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.findIndex((ref) => ref === entry.target);
            if (index !== -1) {
              setCurrentSection(index);
            }
          }
        });
      },
      { threshold: 0.5, root: containerRef.current }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Hide controls after inactivity
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const handleActivity = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };
    
    handleActivity();
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('touchstart', handleActivity);
    
    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      clearTimeout(timeout);
    };
  }, []);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const restartTrailer = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
    setCurrentSection(0);
    setIsPlaying(true);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Fullscreen error:', error);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const scrollToSection = (index: number) => {
    const section = sectionRefs.current[index];
    if (section && containerRef.current) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setCurrentSection(index);
    setIsPlaying(false);
  };

  return (
    <>
      <Seo title="Showcase | VoidLinks" description="See standout VoidLinks profiles featuring themes, animations, and effects." path="/showcase" />
    <div 
      ref={containerRef}
      className="h-screen bg-black text-white overflow-y-auto overflow-x-hidden"
      style={{ 
        scrollBehavior: 'auto',
        contain: 'layout style paint',
      }}
    >
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-400 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Floating Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 flex-wrap justify-center"
          >
            {/* Main Playback Controls */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/90 backdrop-blur-md border border-white/20 shadow-2xl">
              <button
                onClick={togglePlay}
                className="p-2.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
              </button>
              <button
                onClick={restartTrailer}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                title="Restart"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
              
              <div className="w-px h-6 bg-white/20" />
              
              {/* Volume Controls */}
              <div 
                className="relative flex items-center"
                onMouseEnter={() => setShowVolumeSlider(true)}
                onMouseLeave={() => setShowVolumeSlider(false)}
              >
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
                
                <AnimatePresence>
                  {showVolumeSlider && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 80 }}
                      exit={{ opacity: 0, width: 0 }}
                      className="overflow-hidden"
                    >
                      <Slider
                        value={[isMuted ? 0 : volume]}
                        onValueChange={([val]) => {
                          setVolume(val);
                          if (val > 0) setIsMuted(false);
                        }}
                        max={100}
                        step={1}
                        className="w-20 mx-2"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <div className="w-px h-6 bg-white/20" />
              
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              >
                {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
              </button>
              
              <div className="w-px h-6 bg-white/20" />
              
              <span className="text-sm text-gray-400 font-mono min-w-[3rem] text-center">
                {currentSection + 1}/{sections.length}
              </span>
            </div>

            {/* Section Navigation */}
            <div className="flex items-center gap-1 px-3 py-2 rounded-full bg-black/90 backdrop-blur-md border border-white/20 shadow-2xl">
              {sections.map((section, index) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(index)}
                  className={`relative px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    currentSection === index
                      ? 'text-white'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {currentSection === index && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{section.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen indicator */}
      <AnimatePresence>
        {isFullscreen && showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-4 right-4 z-50 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/50 text-green-400 text-xs font-medium"
          >
            Fullscreen Mode • Press ESC to exit
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playing indicator */}
      <AnimatePresence>
        {isPlaying && showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-4 left-4 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/20 border border-red-500/50"
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-red-500"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-red-400 text-xs font-medium">REC</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Optimized background - static elements for performance */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ willChange: 'auto' }}>
        <GlowingOrb color="bg-purple-600" size={400} left="10%" top="10%" />
        <GlowingOrb color="bg-cyan-600" size={300} left="70%" top="20%" />
        <GlowingOrb color="bg-pink-600" size={350} left="50%" top="60%" />
        <GlowingOrb color="bg-amber-600" size={280} left="20%" top="70%" />
        <GlowingOrb color="bg-blue-600" size={320} left="80%" top="80%" />
        
        {/* Grid pattern - static */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Removed scanline animation for better performance */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
          }}
        />
      </div>

      {/* Hero Section */}
      <section 
        ref={(el) => (sectionRefs.current[0] = el)}
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center z-10"
        >
          {/* Cinematic intro animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, type: 'spring', stiffness: 100 }}
            className="mb-8"
          >
            <FloatingElement delay={0}>
              <div className="flex justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="relative"
                >
                  <div className="w-40 h-40 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 p-1">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                      >
                        <VoidLogo />
                      </motion.div>
                    </div>
                  </div>
                  {[1, 2, 3].map((ring) => (
                    <motion.div
                      key={ring}
                      className="absolute inset-0 rounded-full border border-purple-500/30"
                      style={{ margin: -ring * 15 }}
                      animate={{ 
                        scale: [1, 1.1, 1], 
                        opacity: [0.3, 0.6, 0.3],
                        rotate: ring % 2 === 0 ? 360 : -360
                      }}
                      transition={{ 
                        duration: 3 + ring, 
                        repeat: Infinity,
                        delay: ring * 0.2
                      }}
                    />
                  ))}
                </motion.div>
              </div>
            </FloatingElement>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.h1
              className="text-7xl md:text-9xl font-display font-bold mb-6"
              animate={{
                textShadow: [
                  '0 0 20px rgba(139, 92, 246, 0.5)',
                  '0 0 40px rgba(236, 72, 153, 0.5)',
                  '0 0 20px rgba(6, 182, 212, 0.5)',
                  '0 0 20px rgba(139, 92, 246, 0.5)',
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                VoidLinks
              </span>
            </motion.h1>
          </motion.div>

          <motion.p
            className="text-2xl md:text-3xl text-gray-400 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            The most customizable link-in-bio platform ever created.
            <br />
            <motion.span 
              className="text-purple-400 font-semibold"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Express yourself without limits.
            </motion.span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex gap-4 justify-center"
          >
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 gap-2 text-lg px-10 py-6">
                Get Started <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/demo">
              <Button size="lg" variant="outline" className="gap-2 text-lg px-10 py-6 border-purple-500/50 hover:bg-purple-500/20">
                View Demo
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="h-10 w-10 text-purple-400" />
        </motion.div>
      </section>

      {/* Features Grid */}
      <section 
        ref={(el) => (sectionRefs.current[1] = el)}
        id="features"
        className="relative min-h-screen flex items-center py-32 px-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-6xl mx-auto w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl md:text-7xl font-display font-bold mb-4"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                backgroundImage: 'linear-gradient(90deg, #06b6d4, #a855f7, #06b6d4)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Packed with Features
            </motion.h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Everything you need to create the perfect link-in-bio page
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden group cursor-pointer ${
                  activeFeature === index ? 'ring-2 ring-purple-500 scale-105' : ''
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />
                <motion.div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                  animate={activeFeature === index ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="h-7 w-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Themes Showcase */}
      <section 
        ref={(el) => (sectionRefs.current[2] = el)}
        id="themes"
        className="relative min-h-screen flex items-center py-32 px-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 
              className="text-5xl md:text-7xl font-display font-bold mb-4 bg-gradient-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent"
            >
              Stunning Themes
            </h2>
            <p className="text-gray-400 text-xl">
              12+ beautiful themes to match your style
            </p>
          </motion.div>

          <div className="relative">
            <div className="flex gap-6 overflow-hidden justify-center flex-wrap">
              {themes.map((theme, index) => (
                <motion.div
                  key={theme.name}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                  whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ scale: 1.1, rotateY: 10 }}
                  className={`relative w-44 h-64 rounded-2xl ${theme.class} border border-white/20 overflow-hidden cursor-pointer transition-all duration-500 ${
                    activeTheme === index ? 'ring-4 ring-white scale-110 z-10' : ''
                  }`}
                  onClick={() => setActiveTheme(index)}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <motion.div 
                      className="w-14 h-14 rounded-full bg-white/20 mb-3"
                      animate={activeTheme === index ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <div className="w-24 h-3 rounded bg-white/30 mb-2" />
                    <div className="w-20 h-2 rounded bg-white/20 mb-4" />
                    <div className="space-y-2 w-full px-4">
                      {[1, 2, 3].map((i) => (
                        <motion.div 
                          key={i}
                          className="w-full h-7 rounded-lg bg-white/20"
                          animate={activeTheme === index ? { x: [0, 5, 0] } : {}}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                        />
                      ))}
                    </div>
                  </div>
                  <motion.div
                    className="absolute bottom-4 left-0 right-0 text-center"
                    animate={{ y: activeTheme === index ? 0 : 5 }}
                  >
                    <span className="text-white font-semibold text-sm bg-black/60 px-4 py-1.5 rounded-full">
                      {theme.name}
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Tiers Section */}
      <section 
        ref={(el) => (sectionRefs.current[3] = el)}
        id="tiers"
        className="relative min-h-screen flex items-center py-32 px-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-4 bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">
              Choose Your Tier
            </h2>
            <p className="text-gray-400 text-xl">
              Unlock features based on your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5, type: 'spring' }}
                whileHover={{ y: -20, scale: 1.05 }}
                className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 overflow-hidden"
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-0 hover:opacity-10 transition-opacity duration-500`}
                />
                <div className={`inline-block px-5 py-2 rounded-full bg-gradient-to-r ${tier.color} mb-4`}>
                  <span className="font-bold text-white text-lg">{tier.name}</span>
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + i * 0.1 }}
                      className="flex items-center gap-2 text-gray-300"
                    >
                      <Star className="h-4 w-4 text-purple-400 flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Admin/Moderator Tools */}
      <section 
        ref={(el) => (sectionRefs.current[4] = el)}
        id="moderation"
        className="relative min-h-screen flex items-center py-32 px-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Powerful Moderation
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Built-in tools for platform safety and management
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Moderator Dashboard', desc: 'Review reports, manage users', color: 'from-blue-500 to-cyan-500' },
              { icon: Settings, title: 'Admin Controls', desc: 'Role management, platform settings', color: 'from-purple-500 to-pink-500' },
              { icon: Users, title: 'User Management', desc: 'Suspend, warn, and moderate pages', color: 'from-amber-500 to-orange-500' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30, rotateX: -20 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20"
              >
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-6`}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                >
                  <item.icon className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Interactive Demo Section */}
      <section 
        ref={(el) => (sectionRefs.current[5] = el)}
        id="demo"
        className="relative min-h-screen flex items-center py-32 px-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Live Preview
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden border border-purple-500/30"
            whileHover={{ scale: 1.02 }}
          >
            {/* Mock Profile Card */}
            <div className={`p-10 ${themes[activeTheme].class} transition-all duration-500`}>
              <div className="flex flex-col items-center">
                {/* Avatar with decoration */}
                <motion.div
                  className="relative mb-8"
                  animate={{ 
                    boxShadow: [
                      '0 0 30px rgba(139, 92, 246, 0.5)',
                      '0 0 50px rgba(236, 72, 153, 0.5)',
                      '0 0 30px rgba(6, 182, 212, 0.5)',
                      '0 0 30px rgba(139, 92, 246, 0.5)',
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="w-36 h-36 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1">
                    <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-5xl">
                      👤
                    </div>
                  </div>
                  {/* Animated rings */}
                  <motion.div
                    className="absolute inset-[-8px] rounded-full border-2 border-cyan-400"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="absolute inset-[-16px] rounded-full border border-purple-400/50"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="absolute inset-[-24px] rounded-full border border-pink-400/30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>

                {/* Name with animation */}
                <motion.h3
                  className="text-4xl font-bold mb-3"
                  animate={{
                    textShadow: [
                      '0 0 15px rgba(139, 92, 246, 0.8)',
                      '0 0 25px rgba(236, 72, 153, 0.8)',
                      '0 0 15px rgba(6, 182, 212, 0.8)',
                      '0 0 15px rgba(139, 92, 246, 0.8)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                    Your Name Here
                  </span>
                </motion.h3>

                {/* Badges */}
                <div className="flex gap-2 mb-8">
                  {['Premium+', 'Verified', 'Creator'].map((badge, i) => (
                    <motion.span
                      key={badge}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.2 }}
                      whileHover={{ scale: 1.1 }}
                      className="px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-sm font-medium border border-purple-500/50"
                    >
                      {badge}
                    </motion.span>
                  ))}
                </div>

                {/* Link cards */}
                <div className="w-full max-w-md space-y-4">
                  {['Instagram', 'YouTube', 'TikTok', 'Discord'].map((link, i) => (
                    <motion.div
                      key={link}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-center cursor-pointer hover:bg-white/20 transition-all font-medium"
                    >
                      {link}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section 
        ref={(el) => (sectionRefs.current[6] = el)}
        id="cta"
        className="relative min-h-screen flex items-center py-32 px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center w-full"
        >
          <motion.div
            animate={{
              boxShadow: [
                '0 0 60px rgba(139, 92, 246, 0.4)',
                '0 0 120px rgba(236, 72, 153, 0.4)',
                '0 0 60px rgba(6, 182, 212, 0.4)',
                '0 0 60px rgba(139, 92, 246, 0.4)',
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block p-16 rounded-3xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30"
          >
            <motion.h2
              className="text-5xl md:text-6xl font-display font-bold mb-8"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                backgroundImage: 'linear-gradient(90deg, #a855f7, #ec4899, #06b6d4, #a855f7)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Ready to Stand Out?
            </motion.h2>
            <p className="text-gray-400 text-xl mb-10 max-w-lg mx-auto">
              Create your unique link-in-bio page in minutes. No coding required.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/auth">
                <motion.div 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.95 }}
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(168, 85, 247, 0.5)',
                      '0 0 40px rgba(236, 72, 153, 0.5)',
                      '0 0 20px rgba(168, 85, 247, 0.5)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="rounded-xl"
                >
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 gap-2 text-xl px-12 py-7">
                    <Crown className="h-6 w-6" />
                    Create Your Page
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <VoidLogo />
            <span className="text-gray-400">© 2026 VoidLinks</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">Refunds</Link>
            <a href="https://discord.gg/xqvJ7ZhSDz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Discord
            </a>
          </div>
        </div>
      </footer>
    </div>
  </>
  );
};

export default Showcase;
