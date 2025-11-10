import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { LoadingScreen } from './components/LoadingScreen';
import { FloatingParticles } from './components/FloatingParticles';
import { HeroSection } from './components/HeroSection';
import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { AIChat } from './components/AIChat';
import { MoodTracker } from './components/MoodTracker';
import { TherapistDashboard } from './components/TherapistDashboard';
import { Resources } from './components/Resources';
import { Journal } from './components/Journal';
import { Settings } from './components/Settings';
import { Appointments } from './components/Appointments';
import { FloatingBackButton } from './components/FloatingBackButton';
import { FloatingAIChatBot } from './components/FloatingAIChatBot';
import { Animated3DBackground, PageTransition3D } from './components/3DGraphics';
import { useLocalStorage } from './hooks/useLocalStorage';
import { User, MoodEntry, ViewType } from './types';
import {
  Heart,
  Shield,
  MessageCircle,
  Users,
  Sparkles,
  Lock,
  Star,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import {
  ThinkingCharacter,
  SupportiveCharacter,
  HappyCharacter,
  CalmCharacter,
  ChatbotMascot
} from './components/AnimeCharacters';
import {
  AnxiousCharacter,
  ExcitedCharacter,
  SadCharacter,
  ConfusedCharacter,
  AngryCharacter,
  SleepyCharacter
} from './components/MoodCharacters';
import {
  CloudShape,
  HeartPulse,
  RainbowArc,
  SparkleEffect,
  CuteSticker,
  FloatingSticker,
  BubbleChat
} from './components/DecorativeElements';
import { FloatingSphere, FloatingCube } from './components/3DGraphics';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('currentUser', null);
  const [moodData, setMoodData] = useLocalStorage<MoodEntry[]>('moodData', []);
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');

  // Check if user is logged in on mount
  useEffect(() => {
    if (currentUser) {
      setCurrentView('dashboard');
    }
  }, []);

  const handleLoadingComplete = () => {
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.success('Logged out successfully! Come back soon! 💜', {
      duration: 3000,
      position: 'top-center',
    });
  };

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveMood = (entry: MoodEntry) => {
    setMoodData([...moodData, entry]);
  };

  const features = [
    {
      icon: MessageCircle,
      title: '24/7 AI Companion',
      description: 'Chat anytime, anywhere. Your AI friend is always ready to listen and support you.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Heart,
      title: 'Emotion Tracking',
      description: 'Understand your feelings better with mood tracking and emotional insights.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your conversations are encrypted and private. We never share your data.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Star,
      title: 'Personalized Support',
      description: 'Get customized advice and activities tailored to your unique needs.',
      color: 'from-purple-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'Instant Response',
      description: 'No waiting, no judgment. Get immediate support when you need it most.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Users,
      title: 'Community Connection',
      description: 'Connect with others who understand, in a safe and moderated environment.',
      color: 'from-green-500 to-teal-500',
    },
  ];

  // Render current view
  const renderView = () => {
    if (!currentUser && currentView !== 'landing') {
      setCurrentView('landing');
      return null;
    }

    switch (currentView) {
      case 'dashboard':
        return currentUser ? (
          <Dashboard
            user={currentUser}
            moodData={moodData}
            onNavigate={handleNavigate}
          />
        ) : null;

      case 'chat':
        return <AIChat onBack={() => handleNavigate('dashboard')} />;

      case 'mood':
        return <MoodTracker moodData={moodData} onSaveMood={handleSaveMood} onBack={() => handleNavigate('dashboard')} />;

      case 'therapists':
        return <TherapistDashboard onBack={() => handleNavigate('dashboard')} />;

      case 'resources':
        return <Resources onBack={() => handleNavigate('dashboard')} />;

      case 'journal':
        return <Journal onBack={() => handleNavigate('dashboard')} />;

      case 'settings':
        return <Settings onBack={() => handleNavigate('dashboard')} />;

      case 'appointments':
        return <Appointments onBack={() => handleNavigate('dashboard')} onJoinSession={(sessionId) => {
          // Find the session
          const sessions = JSON.parse(localStorage.getItem('therapySessions') || '[]');
          const session = sessions.find((s: any) => s.id === sessionId);
          
          if (session) {
            // Update session status to completed after joining
            const updatedSessions = sessions.map((s: any) =>
              s.id === sessionId ? { ...s, status: 'completed' } : s
            );
            localStorage.setItem('therapySessions', JSON.stringify(updatedSessions));
            
            // Navigate to appropriate session interface
            if (session.type === 'video') {
              toast.success('Joining video call...');
              // In a real app, this would open the video call interface
            } else if (session.type === 'chat') {
              toast.success('Opening chat...');
              // Navigate to chat interface
            } else {
              toast.success('Initiating phone call...');
              // Initiate phone call
            }
          }
        }} />;

      case 'landing':
      default:
        return (
          <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 overflow-hidden">
            <FloatingParticles />
            <Header 
              user={currentUser}
              onLogin={() => {
                setAuthMode('login');
                setAuthModalOpen(true);
              }}
              onLogout={handleLogout}
              onNavigate={handleNavigate}
            />
            
            {/* Hero Section */}
            <HeroSection />

            {/* About Section */}
            <section id="about" className="relative py-20 bg-white/40 backdrop-blur-sm overflow-hidden">
              {/* Decorative Elements */}
              <CloudShape className="absolute top-10 right-10 w-48 opacity-30" color="#E0E7FF" />
              <CloudShape className="absolute bottom-10 left-10 w-40 opacity-30" color="#FCE7F3" />
              <RainbowArc className="absolute top-0 left-0 w-64 opacity-20" />
              <FloatingSticker emoji="🎨" className="absolute top-20 right-1/4" delay={0} />
              <FloatingSticker emoji="🌟" className="absolute bottom-20 left-1/4" delay={1} />
              
              <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left - Anime Characters */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-6 shadow-lg">
                        <div className="w-full h-48">
                          <HappyCharacter />
                        </div>
                        <BubbleChat message="I feel understood!" className="mt-4 text-sm" />
                      </div>
                      <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-6 shadow-lg mt-8">
                        <div className="w-full h-48">
                          <CalmCharacter />
                        </div>
                        <BubbleChat message="So peaceful..." className="mt-4 text-sm" />
                      </div>
                    </div>
                    
                    {/* Floating decorations */}
                    <SparkleEffect className="absolute -top-6 -right-6 w-20" />
                    <HeartPulse className="absolute -bottom-6 -left-6 w-16" />
                  </motion.div>
                  
                  {/* Right - Text Content */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center lg:text-left"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.6, type: 'spring' }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full mb-6"
                    >
                      <Sparkles className="w-4 h-4 text-purple-500" />
                      <span className="text-purple-700">About ZEN-MIND</span>
                    </motion.div>

                    <h2 className="mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                      Your Personal Mental Wellness Companion
                    </h2>

                    <p className="text-gray-600 mb-6">
                      ZEN-MIND is designed specifically for teenagers navigating the complexities of growing up. 
                      We understand that life can be overwhelming, and sometimes you just need someone to talk to 
                      who won't judge, who's always available, and who truly cares about your wellbeing.
                    </p>

                    <p className="text-gray-600">
                      Our AI companion combines advanced technology with empathy to provide you with a safe, 
                      supportive space where you can express yourself freely, learn coping strategies, and 
                      develop emotional resilience.
                    </p>
                    
                    {/* Cute mascot */}
                    <div className="mt-8 flex justify-center lg:justify-start">
                      <div className="w-32 h-32">
                        <ChatbotMascot />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section id="features" className="relative py-20 overflow-hidden">
              {/* Decorative background */}
              <CuteSticker type="sun" className="absolute top-10 left-10 w-24 opacity-40" />
              <CuteSticker type="moon" className="absolute bottom-10 right-10 w-20 opacity-40" />
              <FloatingSticker emoji="💪" className="absolute top-1/4 right-20" delay={0.5} />
              <FloatingSticker emoji="🎯" className="absolute bottom-1/4 left-20" delay={1.5} />
              
              <div className="container mx-auto px-6">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full mb-6"
                  >
                    <Star className="w-4 h-4 text-purple-500" />
                    <span className="text-purple-700">Features</span>
                  </motion.div>

                  <h2 className="mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                    Everything You Need for Better Mental Health
                  </h2>
                  
                  {/* Cute character decoration */}
                  <div className="flex justify-center gap-8 mt-8">
                    <div className="w-20 h-20">
                      <ThinkingCharacter />
                    </div>
                    <div className="w-20 h-20">
                      <SupportiveCharacter />
                    </div>
                  </div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -10 }}
                      className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                    >
                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="mb-3 text-gray-800">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>

                      {/* Glow Effect */}
                      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`} />
                      
                      {/* Cute sticker on hover */}
                      <motion.div
                        className="absolute -top-4 -right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <span className="text-3xl">
                          {index === 0 ? '💬' : index === 1 ? '❤️' : index === 2 ? '🛡️' : index === 3 ? '⭐' : index === 4 ? '⚡' : '👥'}
                        </span>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Mood Tracker Showcase Section */}
            <section className="relative py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 overflow-hidden">
              {/* Background decorations */}
              <FloatingSticker emoji="😊" className="absolute top-10 left-10" delay={0} />
              <FloatingSticker emoji="😌" className="absolute top-20 right-20" delay={0.5} />
              <FloatingSticker emoji="😴" className="absolute bottom-20 left-20" delay={1} />
              <FloatingSticker emoji="🤔" className="absolute bottom-10 right-10" delay={1.5} />
              <SparkleEffect className="absolute top-1/2 left-10 w-16 opacity-40" />
              <HeartPulse className="absolute top-1/4 right-10 w-20 opacity-40" />
              
              <div className="container mx-auto px-6">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center mb-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full mb-6"
                  >
                    <Heart className="w-4 h-4 text-purple-500" />
                    <span className="text-purple-700">Express Your Feelings</span>
                  </motion.div>

                  <h2 className="mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                    How Are You Feeling Today?
                  </h2>
                  
                  <p className="text-gray-600 max-w-2xl mx-auto mb-12">
                    Track your moods with our friendly characters. Each emotion is valid and we're here to support you through all of them!
                  </p>
                </motion.div>

                {/* Mood Characters Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                  {[
                    { Character: ExcitedCharacter, label: 'Excited', color: 'from-yellow-100 to-orange-100' },
                    { Character: HappyCharacter, label: 'Happy', color: 'from-green-100 to-teal-100' },
                    { Character: CalmCharacter, label: 'Calm', color: 'from-blue-100 to-cyan-100' },
                    { Character: AnxiousCharacter, label: 'Anxious', color: 'from-purple-100 to-pink-100' },
                    { Character: SadCharacter, label: 'Sad', color: 'from-blue-100 to-indigo-100' },
                    { Character: ConfusedCharacter, label: 'Confused', color: 'from-purple-100 to-violet-100' },
                  ].map(({ Character, label, color }, index) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`bg-gradient-to-br ${color} rounded-3xl p-6 shadow-lg cursor-pointer`}
                    >
                      <div className="w-full h-32 mb-3">
                        <Character />
                      </div>
                      <p className="text-center text-gray-700">{label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Additional mood characters */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6 max-w-2xl mx-auto">
                  {[
                    { Character: AngryCharacter, label: 'Angry', color: 'from-red-100 to-orange-100' },
                    { Character: SleepyCharacter, label: 'Sleepy', color: 'from-indigo-100 to-purple-100' },
                    { Character: SupportiveCharacter, label: 'Loved', color: 'from-pink-100 to-rose-100' },
                  ].map(({ Character, label, color }, index) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`bg-gradient-to-br ${color} rounded-3xl p-6 shadow-lg cursor-pointer`}
                    >
                      <div className="w-full h-32 mb-3">
                        <Character />
                      </div>
                      <p className="text-center text-gray-700">{label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Safe Space Section */}
            <section id="safe-space" className="relative py-20 bg-gradient-to-br from-purple-100/50 via-pink-100/50 to-blue-100/50 overflow-hidden">
              {/* Decorative Elements */}
              <HeartPulse className="absolute top-20 right-10 w-24 opacity-40" />
              <CloudShape className="absolute bottom-20 left-10 w-52 opacity-30" />
              <FloatingSticker emoji="🔒" className="absolute top-1/3 left-1/4" delay={0.5} />
              <FloatingSticker emoji="🤗" className="absolute bottom-1/3 right-1/4" delay={1.5} />
              
              <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.6, type: 'spring' }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
                    >
                      <Shield className="w-4 h-4 text-purple-500" />
                      <span className="text-purple-700">Your Safe Space</span>
                    </motion.div>

                    <h2 className="mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                      A Judgment-Free Zone
                    </h2>

                    <p className="text-gray-600 mb-6">
                      At ZEN-MIND, we believe everyone deserves a place where they can be themselves 
                      without fear of judgment. Our platform is designed with your safety and privacy 
                      as the top priority.
                    </p>

                    <div className="space-y-4">
                      <div className="flex items-start gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                          <Lock className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-gray-800 mb-1">End-to-End Encryption</h4>
                          <p className="text-gray-600">All your conversations are encrypted and secure.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                          <Shield className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-gray-800 mb-1">Anonymous Support</h4>
                          <p className="text-gray-600">Share as much or as little as you're comfortable with.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                          <Heart className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-gray-800 mb-1">Always Here for You</h4>
                          <p className="text-gray-600">24/7 support whenever you need someone to talk to.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    {/* Anime character illustrations instead of photo */}
                    <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl p-8 shadow-2xl">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-2xl p-6">
                          <div className="w-full h-48">
                            <SupportiveCharacter />
                          </div>
                          <div className="mt-4 text-center">
                            <span className="inline-block bg-white/80 px-4 py-2 rounded-full text-gray-700">
                              Always Caring 💚
                            </span>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-6 mt-8">
                          <div className="w-full h-48">
                            <ChatbotMascot />
                          </div>
                          <div className="mt-4 text-center">
                            <span className="inline-block bg-white/80 px-4 py-2 rounded-full text-gray-700">
                              AI Friend 🤖
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Additional cute image */}
                      <div className="mt-6 relative rounded-2xl overflow-hidden">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1759097443399-2ca938231eca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjB3ZWxsbmVzcyUyMHBlYWNlZnVsfGVufDF8fHx8MTc2MjA2OTUzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Peaceful mental wellness"
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/30 to-transparent" />
                      </div>
                    </div>
                    
                    {/* Floating Elements */}
                    <motion.div
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border-2 border-green-200"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-400 flex items-center justify-center text-xl">
                          ✓
                        </div>
                        <div>
                          <div className="text-gray-800">100% Safe</div>
                          <div className="text-gray-500 text-sm">& Secure</div>
                        </div>
                      </div>
                    </motion.div>
                    
                    {/* Decorative stickers */}
                    <SparkleEffect className="absolute -bottom-4 -left-4 w-16" />
                    <CuteSticker type="heart" className="absolute top-1/2 -left-6 w-12 opacity-80" />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* About Us Section */}
            <section id="about-us" className="relative py-20 overflow-hidden">
              {/* Decorative Elements */}
              <RainbowArc className="absolute top-0 right-0 w-96 opacity-20" />
              <CuteSticker type="star" className="absolute top-20 left-20 w-16 opacity-60" />
              <CuteSticker type="flower" className="absolute bottom-20 right-20 w-20 opacity-60" />
              <FloatingSticker emoji="🎉" className="absolute top-1/4 right-1/3" delay={0.5} />
              <FloatingSticker emoji="🌟" className="absolute bottom-1/4 left-1/3" delay={1.5} />
              
              <div className="container mx-auto px-6">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center max-w-4xl mx-auto"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full mb-6"
                  >
                    <Users className="w-4 h-4 text-purple-500" />
                    <span className="text-purple-700">About Us</span>
                  </motion.div>

                  <h2 className="mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                    Built by Teens, for Teens
                  </h2>

                  <p className="text-gray-600 mb-8">
                    ZEN-MIND was created by a team passionate about mental health and technology. 
                    We understand the unique challenges teenagers face because we've been there too. 
                    Our mission is to make mental wellness accessible, stigma-free, and empowering 
                    for every young person.
                  </p>

                  {/* Anime characters celebrating */}
                  <div className="flex justify-center gap-6 mb-12">
                    <div className="w-24 h-24">
                      <HappyCharacter />
                    </div>
                    <div className="w-24 h-24">
                      <SupportiveCharacter />
                    </div>
                    <div className="w-24 h-24">
                      <CalmCharacter />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8 mt-12">
                    {[
                      { value: '10,000+', label: 'Active Users', emoji: '👥' },
                      { value: '500K+', label: 'Conversations', emoji: '💬' },
                      { value: '4.9/5', label: 'User Rating', emoji: '⭐' }
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
                        viewport={{ once: true }}
                        className={`relative bg-gradient-to-br ${
                          index === 0 ? 'from-purple-100 to-pink-100' : 
                          index === 1 ? 'from-pink-100 to-rose-100' : 
                          'from-blue-100 to-cyan-100'
                        } rounded-3xl p-8 overflow-hidden`}
                      >
                        <div className={`text-${
                          index === 0 ? 'purple' : index === 1 ? 'pink' : 'blue'
                        }-600 mb-2`}>{stat.value}</div>
                        <div className="text-gray-700">{stat.label}</div>
                        <div className="absolute -bottom-2 -right-2 text-6xl opacity-20">{stat.emoji}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-20 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 overflow-hidden">
              {/* Decorative floating elements */}
              <FloatingSticker emoji="💜" className="absolute top-20 left-10 text-white opacity-40" delay={0} />
              <FloatingSticker emoji="✨" className="absolute top-40 right-20 text-white opacity-40" delay={0.5} />
              <FloatingSticker emoji="🌈" className="absolute bottom-20 left-20 text-white opacity-40" delay={1} />
              <FloatingSticker emoji="💫" className="absolute bottom-40 right-10 text-white opacity-40" delay={1.5} />
              <CloudShape className="absolute top-10 right-1/4 w-48 opacity-10" color="white" />
              <CloudShape className="absolute bottom-10 left-1/4 w-56 opacity-10" color="white" />
              
              <div className="container mx-auto px-6">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center text-white max-w-3xl mx-auto"
                >
                  {/* Cute mascot characters */}
                  <div className="flex justify-center gap-4 mb-8">
                    <div className="w-20 h-20">
                      <ChatbotMascot />
                    </div>
                  </div>
                  
                  <h2 className="mb-6 text-white">
                    Ready to Start Your Journey?
                  </h2>

                  <p className="mb-8 text-purple-100">
                    Join thousands of teens who are already experiencing better mental wellness 
                    with ZEN-MIND. Your mind deserves a friend.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthModalOpen(true);
                    }}
                    className="relative px-8 py-4 bg-white text-purple-600 rounded-full overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Get Started Free
                    </span>
                    <div className="absolute inset-0 rounded-full blur-xl bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                  
                  {/* Cute illustrations */}
                  <div className="flex justify-center gap-8 mt-12">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNhcnRvb24lMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzYyMDY5NzM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Anime illustration"
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-white/30"
                    />
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1756388961620-5838b2299714?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwa2F3YWlpJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2MjA2OTczNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Kawaii illustration"
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-white/30"
                    />
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1699568542306-ca1ed61891e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwYXJ0fGVufDF8fHx8MTc2MTk3OTk5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Colorful art"
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-white/30"
                    />
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Footer */}
            <footer className="relative py-12 bg-gray-900 text-white">
              <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-6 h-6 text-purple-400" />
                      <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        ZEN-MIND
                      </span>
                    </div>
                    <p className="text-gray-400">
                      Your Mind, Your Friend.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white mb-4">Product</h4>
                    <ul className="space-y-2 text-gray-400">
                      <li><a href="#features" className="hover:text-purple-400 transition-colors">Features</a></li>
                      <li><a href="#safe-space" className="hover:text-purple-400 transition-colors">Safety</a></li>
                      <li><a href="#about" className="hover:text-purple-400 transition-colors">About</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-white mb-4">Resources</h4>
                    <ul className="space-y-2 text-gray-400">
                      <li><a href="#" className="hover:text-purple-400 transition-colors">Blog</a></li>
                      <li><a href="#" className="hover:text-purple-400 transition-colors">Help Center</a></li>
                      <li><a href="#" className="hover:text-purple-400 transition-colors">Community</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-white mb-4">Legal</h4>
                    <ul className="space-y-2 text-gray-400">
                      <li><a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a></li>
                      <li><a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a></li>
                      <li><a href="#" className="hover:text-purple-400 transition-colors">Contact Us</a></li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
                  <p>&copy; 2024 ZEN-MIND. All rights reserved. Made with 💜 for teens everywhere.</p>
                </div>
              </div>
            </footer>
          </div>
        );
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onLoadingComplete={handleLoadingComplete} />
        ) : (
          <div key={currentView}>
            {/* Global Header - Always show when user is logged in and not on landing/chat page */}
            {!isLoading && currentUser && currentView !== 'landing' && currentView !== 'chat' && (
              <Header 
                user={currentUser}
                onLogin={() => {}}
                onLogout={handleLogout}
                onNavigate={handleNavigate}
              />
            )}
            
            {renderView()}
          </div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          mode={authMode}
          onSuccess={handleAuthSuccess}
          onToggleMode={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
        />
      )}

      {/* Floating AI Chat Bot - Only show on landing and dashboard */}
      {(currentView === 'landing' || currentView === 'dashboard') && currentUser && (
        <FloatingAIChatBot onChatOpen={() => handleNavigate('chat')} />
      )}

      <Toaster position="top-right" richColors />
    </>
  );
}