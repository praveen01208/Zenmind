import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { ChatbotMascot } from './AnimeCharacters';
import { FloatingSticker } from './DecorativeElements';

interface AIChatProps {
  onBack: () => void;
}

export function AIChat({ onBack }: AIChatProps) {
  useEffect(() => {
    // Optional: Add any initialization logic here
    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 overflow-hidden">
      {/* Decorative elements - positioned to not overlap with chat */}
      <FloatingSticker emoji="💬" className="absolute top-4 right-4 md:top-10 md:right-10 pointer-events-none z-0" delay={0} />
      <FloatingSticker emoji="💜" className="absolute bottom-20 left-4 md:bottom-32 md:left-10 pointer-events-none z-0" delay={1} />
      <FloatingSticker emoji="✨" className="absolute top-1/3 left-4 md:left-10 pointer-events-none z-0" delay={2} />

      {/* Back Button - Top Left with proper spacing */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={onBack}
        className="fixed top-4 left-4 md:top-6 md:left-6 z-50 flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all group"
      >
        <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 text-purple-600 group-hover:text-purple-700 transition-colors" />
        <span className="text-sm md:text-base font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
          Back
        </span>
      </motion.button>

      {/* Header with AI Character - Top Right */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 right-4 md:top-6 md:right-6 z-40 flex items-center gap-3 px-4 py-2 md:px-6 md:py-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg border-2 border-purple-200"
      >
        <motion.div
          className="w-10 h-10 md:w-12 md:h-12"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChatbotMascot />
        </motion.div>
        <div className="hidden sm:block">
          <p className="text-sm md:text-base font-medium text-gray-800">ZEN AI Support</p>
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 bg-green-500 rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <p className="text-xs text-gray-600">Online</p>
          </div>
        </div>
      </motion.div>

      {/* Botpress Chat iframe - Full Screen with proper margins */}
      <div className="fixed inset-0 pt-20 md:pt-24 pb-4 md:pb-6 px-4 md:px-6 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full h-full bg-white rounded-2xl md:rounded-3xl shadow-2xl border-2 border-purple-200 overflow-hidden"
        >
          <iframe
            src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/11/09/17/20251109173139-QPZXD221.json"
            className="w-full h-full border-0"
            title="ZEN-MIND AI Support Chat"
            allow="microphone; camera"
          />
        </motion.div>
      </div>

      {/* Loading Indicator (shows while iframe loads) */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 z-5 pointer-events-none"
      >
        <div className="text-center">
          <motion.div
            className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4"
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0] 
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
          >
            <ChatbotMascot />
          </motion.div>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-gray-600 text-sm md:text-base"
          >
            Connecting to ZEN AI...
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
