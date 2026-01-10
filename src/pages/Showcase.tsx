import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import VoidLogo from '@/components/VoidLogo';
import { Button } from '@/components/ui/button';
import { 
  Sparkles, Palette, Shield, Users, Zap, 
  Star, Crown, Music, Image, Video, 
  Link as LinkIcon, Eye, Settings, ArrowRight,
  ChevronDown, Globe, Layers, Wand2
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
  { name: 'Owner', color: 'from-cyan-400 to-blue-500', features: ['All features', 'Admin dashboard', 'Moderation tools', 'Platform control'] },
];

const themes = [
  { name: 'Void', class: 'bg-gradient-to-br from-gray-900 via-purple-900/20 to-black' },
  { name: 'Neon', class: 'bg-gradient-to-br from-black via-pink-900/30 to-cyan-900/30' },
  { name: 'Cyberpunk', class: 'bg-gradient-to-br from-yellow-900/30 via-black to-pink-900/30' },
  { name: 'Vaporwave', class: 'bg-gradient-to-br from-pink-500/30 via-purple-500/30 to-cyan-500/30' },
  { name: 'Aurora', class: 'bg-gradient-to-br from-green-900/30 via-blue-900/30 to-purple-900/30' },
  { name: 'Retro', class: 'bg-gradient-to-br from-orange-900/30 via-yellow-900/20 to-red-900/30' },
];

const FloatingElement = ({ children, delay = 0, duration = 3 }: { children: React.ReactNode; delay?: number; duration?: number }) => (
  <motion.div
    animate={{
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
  >
    {children}
  </motion.div>
);

const GlowingOrb = ({ color, size, left, top, delay }: { color: string; size: number; left: string; top: string; delay: number }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl opacity-30 ${color}`}
    style={{ width: size, height: size, left, top }}
    animate={{
      scale: [1, 1.3, 1],
      opacity: [0.2, 0.4, 0.2],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
  />
);

const Showcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeTheme, setActiveTheme] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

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

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <GlowingOrb color="bg-purple-600" size={400} left="10%" top="10%" delay={0} />
        <GlowingOrb color="bg-cyan-600" size={300} left="70%" top="20%" delay={1} />
        <GlowingOrb color="bg-pink-600" size={350} left="50%" top="60%" delay={2} />
        <GlowingOrb color="bg-amber-600" size={280} left="20%" top="70%" delay={1.5} />
        <GlowingOrb color="bg-blue-600" size={320} left="80%" top="80%" delay={0.5} />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center z-10"
        >
          <FloatingElement delay={0}>
            <div className="flex justify-center mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 p-1">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                    <VoidLogo />
                  </div>
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-purple-500/50"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </div>
          </FloatingElement>

          <motion.h1
            className="text-6xl md:text-8xl font-display font-bold mb-6"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x">
              VoidLinks
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            The most customizable link-in-bio platform ever created.
            <br />
            <span className="text-purple-400">Express yourself without limits.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex gap-4 justify-center"
          >
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 gap-2 text-lg px-8">
                Get Started <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/demo">
              <Button size="lg" variant="outline" className="gap-2 text-lg px-8 border-purple-500/50 hover:bg-purple-500/20">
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
          <ChevronDown className="h-8 w-8 text-purple-400" />
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative py-32 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-display font-bold text-center mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Packed with Features
            </span>
          </motion.h2>
          <motion.p
            className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Everything you need to create the perfect link-in-bio page
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden group cursor-pointer ${
                  activeFeature === index ? 'ring-2 ring-purple-500' : ''
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Themes Showcase */}
      <section className="relative py-32 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-display font-bold text-center mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent">
              Stunning Themes
            </span>
          </motion.h2>
          <motion.p
            className="text-gray-400 text-center text-lg mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            12+ beautiful themes to match your style
          </motion.p>

          <div className="relative">
            <div className="flex gap-4 overflow-hidden justify-center flex-wrap">
              {themes.map((theme, index) => (
                <motion.div
                  key={theme.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className={`relative w-40 h-56 rounded-2xl ${theme.class} border border-white/20 overflow-hidden cursor-pointer ${
                    activeTheme === index ? 'ring-2 ring-white scale-110' : ''
                  }`}
                  onClick={() => setActiveTheme(index)}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 mb-3" />
                    <div className="w-20 h-3 rounded bg-white/30 mb-2" />
                    <div className="w-16 h-2 rounded bg-white/20 mb-4" />
                    <div className="space-y-2 w-full px-4">
                      <div className="w-full h-6 rounded-lg bg-white/20" />
                      <div className="w-full h-6 rounded-lg bg-white/20" />
                      <div className="w-full h-6 rounded-lg bg-white/20" />
                    </div>
                  </div>
                  <motion.div
                    className="absolute bottom-4 left-0 right-0 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-white font-medium text-sm bg-black/50 px-3 py-1 rounded-full">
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
      <section className="relative py-32 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-display font-bold text-center mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">
              Choose Your Tier
            </span>
          </motion.h2>
          <motion.p
            className="text-gray-400 text-center text-lg mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Unlock features based on your needs
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ y: -20, scale: 1.02 }}
                className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden"
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-0 hover:opacity-10 transition-opacity duration-500`}
                />
                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${tier.color} mb-4`}>
                  <span className="font-bold text-white">{tier.name}</span>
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
      <section className="relative py-32 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-display font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Powerful Moderation
            </span>
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg mb-16 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Built-in tools for platform safety and management
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Moderator Dashboard', desc: 'Review reports, manage users' },
              { icon: Settings, title: 'Admin Controls', desc: 'Role management, platform settings' },
              { icon: Users, title: 'User Management', desc: 'Suspend, warn, and moderate pages' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20"
              >
                <item.icon className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Interactive Demo Section */}
      <section className="relative py-32 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            className="relative rounded-3xl overflow-hidden border border-purple-500/30"
            whileHover={{ scale: 1.02 }}
          >
            {/* Mock Profile Card */}
            <div className={`p-8 ${themes[activeTheme].class}`}>
              <div className="flex flex-col items-center">
                {/* Avatar with decoration */}
                <motion.div
                  className="relative mb-6"
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(139, 92, 246, 0.5)',
                      '0 0 40px rgba(236, 72, 153, 0.5)',
                      '0 0 20px rgba(139, 92, 246, 0.5)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1">
                    <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                      <span className="text-4xl">👤</span>
                    </div>
                  </div>
                  {/* Animated ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-cyan-400"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="absolute inset-[-10px] rounded-full border border-purple-400/50"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>

                {/* Name with animation */}
                <motion.h3
                  className="text-3xl font-bold mb-2"
                  animate={{
                    textShadow: [
                      '0 0 10px rgba(139, 92, 246, 0.8)',
                      '0 0 20px rgba(236, 72, 153, 0.8)',
                      '0 0 10px rgba(139, 92, 246, 0.8)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                    Your Name Here
                  </span>
                </motion.h3>

                {/* Badges */}
                <div className="flex gap-2 mb-6">
                  {['Premium+', 'Verified', 'Creator'].map((badge, i) => (
                    <motion.span
                      key={badge}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.2 }}
                      className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-sm border border-purple-500/50"
                    >
                      {badge}
                    </motion.span>
                  ))}
                </div>

                {/* Link cards */}
                <div className="w-full max-w-sm space-y-3">
                  {['Instagram', 'YouTube', 'TikTok', 'Discord'].map((link, i) => (
                    <motion.div
                      key={link}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-center cursor-pointer hover:bg-white/20 transition-all"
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
      <section className="relative py-32 px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            animate={{
              boxShadow: [
                '0 0 50px rgba(139, 92, 246, 0.3)',
                '0 0 100px rgba(236, 72, 153, 0.3)',
                '0 0 50px rgba(139, 92, 246, 0.3)',
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block p-12 rounded-3xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30"
          >
            <motion.h2
              className="text-4xl md:text-5xl font-display font-bold mb-6"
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
            <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
              Create your unique link-in-bio page in minutes. No coding required.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/auth">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 gap-2 text-lg px-10 py-6">
                    <Crown className="h-5 w-5" />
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
  );
};

export default Showcase;
