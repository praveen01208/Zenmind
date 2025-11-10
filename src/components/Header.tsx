import { motion } from 'motion/react';
import { 
  Brain, 
  Sparkles, 
  MessageCircle, 
  Heart, 
  BookOpen, 
  Users, 
  Calendar, 
  TrendingUp, 
  Settings,
  LogOut,
  Menu,
  X,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';
import { User, ViewType } from '../types';
import { Button } from './ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';

interface HeaderProps {
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  onNavigate: (view: ViewType) => void;
}

export function Header({ user, onLogin, onLogout, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setIsScrolled(window.scrollY > 20);
    });
  }

  const navItems = user ? [
    { icon: TrendingUp, label: 'Dashboard', view: 'dashboard' as ViewType },
    { icon: MessageCircle, label: 'Chat', view: 'chat' as ViewType },
    { icon: Heart, label: 'Mood', view: 'mood' as ViewType },
    { icon: BookOpen, label: 'Journal', view: 'journal' as ViewType },
    { icon: Users, label: 'Therapists', view: 'therapists' as ViewType },
    { icon: Calendar, label: 'Appointments', view: 'appointments' as ViewType },
  ] : [];

  const handleLogout = () => {
    setMobileMenuOpen(false);
    setShowLogoutDialog(false);
    onLogout();
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => onNavigate(user ? 'dashboard' : 'landing')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="relative">
              <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-purple-500 rounded-full blur-md"
              />
            </div>
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent text-base sm:text-lg md:text-xl">
              ZEN-MIND
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          {user ? (
            <div className="hidden md:flex items-center gap-3 lg:gap-6">
              {navItems.map((item) => (
                <motion.button
                  key={item.view}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate(item.view)}
                  className="flex items-center gap-2 text-gray-700 hover:text-purple-500 transition-colors text-sm lg:text-base"
                >
                  <item.icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{item.label}</span>
                </motion.button>
              ))}
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('settings')}
                className="p-2 text-gray-700 hover:text-purple-500 transition-colors"
              >
                <Settings className="w-4 h-4 lg:w-5 lg:h-5" />
              </motion.button>
              
              <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
                <AlertDialogTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-4 lg:px-6 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full overflow-hidden group shadow-lg"
                  >
                    <span className="relative z-10 flex items-center gap-2 text-sm lg:text-base">
                      <LogOut className="w-4 h-4" />
                      <span className="hidden sm:inline">Logout</span>
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-pink-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 rounded-full blur-xl bg-gradient-to-r from-red-500/50 to-pink-500/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-white/95 backdrop-blur-xl border-2 border-purple-200 rounded-3xl">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2 text-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                      <AlertCircle className="w-6 h-6 text-purple-500" />
                      Confirm Logout
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-gray-600 text-base pt-2">
                      Are you sure you want to logout? You'll be redirected to the landing page.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter className="gap-2 sm:gap-0">
                    <AlertDialogCancel className="rounded-xl border-2 border-gray-300 hover:bg-gray-50">
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleLogout}
                      className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl shadow-lg"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Yes, Logout
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-gray-700 hover:text-purple-500 transition-colors">
                About
              </a>
              <a href="#features" className="text-gray-700 hover:text-purple-500 transition-colors">
                Features
              </a>
              <a href="#safe-space" className="text-gray-700 hover:text-purple-500 transition-colors">
                Safe Space
              </a>
              <a href="#about-us" className="text-gray-700 hover:text-purple-500 transition-colors">
                About Us
              </a>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onLogin}
                className="relative px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Get Started
                </span>
                <div className="absolute inset-0 rounded-full blur-lg bg-gradient-to-r from-purple-500/60 to-pink-500/60 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-purple-500 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 bg-white rounded-2xl shadow-xl p-4 space-y-2"
          >
            {user ? (
              <>
                {navItems.map((item) => (
                  <button
                    key={item.view}
                    onClick={() => {
                      onNavigate(item.view);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-500 rounded-xl transition-colors"
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
                <button
                  onClick={() => {
                    onNavigate('settings');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-500 rounded-xl transition-colors"
                >
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </button>
                
                {/* Enhanced Logout Button for Mobile */}
                <div className="pt-2 border-t border-gray-100">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl transition-all shadow-lg hover:shadow-xl"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                      </motion.button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-white/95 backdrop-blur-xl border-2 border-purple-200 rounded-3xl max-w-[90%] sm:max-w-md">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2 text-xl sm:text-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                          <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
                          Confirm Logout
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-600 text-sm sm:text-base pt-2">
                          Are you sure you want to logout? You'll be redirected to the landing page.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                        <AlertDialogCancel className="rounded-xl border-2 border-gray-300 hover:bg-gray-50 w-full sm:w-auto">
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleLogout}
                          className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl shadow-lg w-full sm:w-auto"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Yes, Logout
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </>
            ) : (
              <>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-500 rounded-xl transition-colors"
                >
                  About
                </a>
                <a
                  href="#features"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-500 rounded-xl transition-colors"
                >
                  Features
                </a>
                <a
                  href="#safe-space"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-500 rounded-xl transition-colors"
                >
                  Safe Space
                </a>
                <a
                  href="#about-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-500 rounded-xl transition-colors"
                >
                  About Us
                </a>
                <button
                  onClick={() => {
                    onLogin();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Get Started
                </button>
              </>
            )}
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
}
