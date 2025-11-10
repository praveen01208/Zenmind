import { motion } from 'motion/react';
import { 
  Calendar, 
  MessageCircle, 
  TrendingUp, 
  Heart, 
  BookOpen, 
  Users,
  Sparkles,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { HappyCharacter, CalmCharacter, ChatbotMascot } from './AnimeCharacters';
import { FloatingSticker, HeartPulse, SparkleEffect, CloudShape } from './DecorativeElements';
import { Animated3DBackground, PageTransition3D, Card3D } from './3DGraphics';
import { User, MoodEntry } from '../types';

interface DashboardProps {
  user: User;
  moodData: MoodEntry[];
  onNavigate: (view: string) => void;
}

export function Dashboard({ user, moodData, onNavigate }: DashboardProps) {
  // Calculate stats
  const calculateStreak = () => {
    if (moodData.length === 0) return 0;
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const hasEntry = moodData.some(entry => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);
        return entryDate.getTime() === checkDate.getTime();
      });
      if (hasEntry) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const calculateAverageMood = () => {
    const lastWeek = moodData.filter(entry => {
      const entryDate = new Date(entry.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return entryDate >= weekAgo;
    });
    if (lastWeek.length === 0) return 0;
    const sum = lastWeek.reduce((acc, entry) => acc + entry.mood, 0);
    return (sum / lastWeek.length).toFixed(1);
  };

  const streak = calculateStreak();
  const avgMood = calculateAverageMood();

  const stats = [
    {
      title: 'Day Streak',
      value: `${streak}`,
      icon: Zap,
      color: 'from-yellow-500 to-orange-500',
      emoji: '🔥'
    },
    {
      title: 'Average Mood',
      value: avgMood > 0 ? avgMood : 'N/A',
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
      emoji: '💖'
    },
    {
      title: 'Chat Sessions',
      value: '3',
      icon: MessageCircle,
      color: 'from-purple-500 to-blue-500',
      emoji: '💬'
    },
    {
      title: 'Next Session',
      value: 'Dec 15',
      icon: Calendar,
      color: 'from-blue-500 to-cyan-500',
      emoji: '📅'
    }
  ];

  const quickActions = [
    { icon: MessageCircle, label: 'Chat with AI', view: 'chat', color: 'from-purple-500 to-pink-500' },
    { icon: Heart, label: 'Log Mood', view: 'mood', color: 'from-pink-500 to-rose-500' },
    { icon: BookOpen, label: 'Journal', view: 'journal', color: 'from-blue-500 to-purple-500' },
    { icon: Users, label: 'Find Therapist', view: 'therapists', color: 'from-green-500 to-teal-500' },
    { icon: Calendar, label: 'Appointments', view: 'appointments', color: 'from-orange-500 to-yellow-500' },
    { icon: TrendingUp, label: 'Resources', view: 'resources', color: 'from-cyan-500 to-blue-500' }
  ];

  return (
    <PageTransition3D>
      <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24 pb-8 overflow-hidden">
        {/* 3D Background Elements */}
        <Animated3DBackground />
        
        {/* Decorative elements */}
        <CloudShape className="absolute top-20 left-10 w-48 opacity-20" color="#E0E7FF" />
        <CloudShape className="absolute bottom-40 right-20 w-56 opacity-20" color="#FCE7F3" />
        <FloatingSticker emoji="⭐" className="absolute top-32 right-32" delay={0} />
        <FloatingSticker emoji="🌈" className="absolute bottom-48 left-24" delay={1} />
        <SparkleEffect className="absolute top-1/2 right-10 w-16 opacity-30" />
        <HeartPulse className="absolute bottom-1/3 left-10 w-20 opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="mb-2">
                Welcome back, {user.name}! 
                <motion.span
                  animate={{ rotate: [0, 20, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                  className="inline-block ml-2"
                >
                  👋
                </motion.span>
              </h1>
              <p className="text-gray-600">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <motion.div
              className="w-24 h-24"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <ChatbotMascot />
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card3D key={index} className="w-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="relative overflow-hidden border-2 border-transparent hover:border-purple-200 transition-all h-full">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color}`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <motion.span
                      className="text-3xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    >
                      {stat.emoji}
                    </motion.span>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                  <p className="text-3xl bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                </CardContent>
                
                  {/* Decorative corner */}
                  <div className={`absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br ${stat.color} opacity-10 rounded-full`} />
                </Card>
              </motion.div>
            </Card3D>
          ))}
        </div>

        {/* Mood Check-in Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 border-none overflow-hidden">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6 items-center">
                <div>
                  <h3 className="mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    How are you feeling today?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Track your mood to understand your mental health journey better
                  </p>
                  <Button
                    onClick={() => onNavigate('mood')}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Log Your Mood
                  </Button>
                </div>
                <div className="flex justify-center gap-4">
                  <motion.div
                    className="w-24 h-24"
                    animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <HappyCharacter />
                  </motion.div>
                  <motion.div
                    className="w-24 h-24"
                    animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  >
                    <CalmCharacter />
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="mb-6 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-500" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((action, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(action.view)}
                className="relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all group"
              >
                <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm text-gray-700 text-center">{action.label}</p>
                
                {/* Hover effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity"
                  style={{ background: `linear-gradient(135deg, ${action.color})` }}
                />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-500" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {moodData.slice(0, 5).map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 + index * 0.1 }}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-purple-50 transition-colors"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                      entry.mood >= 7 ? 'bg-green-100' : entry.mood >= 4 ? 'bg-yellow-100' : 'bg-red-100'
                    }`}>
                      {entry.mood >= 7 ? '😊' : entry.mood >= 4 ? '😐' : '😔'}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800">Mood logged: {entry.mood}/10</p>
                      <p className="text-sm text-gray-500">
                        {new Date(entry.date).toLocaleDateString()} • {entry.emotions.join(', ')}
                      </p>
                    </div>
                  </motion.div>
                ))}
                {moodData.length === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    No recent activity. Start by logging your mood!
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
        </div>
      </div>
    </PageTransition3D>
  );
}
