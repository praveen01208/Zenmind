import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Calendar as CalendarIcon, TrendingUp, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import {
  HappyCharacter,
  CalmCharacter,
  ThinkingCharacter,
  SupportiveCharacter
} from './AnimeCharacters';
import {
  AnxiousCharacter,
  ExcitedCharacter,
  SadCharacter,
  ConfusedCharacter,
  AngryCharacter,
  SleepyCharacter
} from './MoodCharacters';
import { FloatingSticker, HeartPulse, SparkleEffect, RainbowArc } from './DecorativeElements';
import { FloatingBackButton } from './FloatingBackButton';
import { Animated3DBackground, PageTransition3D, Card3D } from './3DGraphics';
import { MoodEntry } from '../types';
import { toast } from 'sonner';

interface MoodTrackerProps {
  moodData: MoodEntry[];
  onSaveMood: (entry: MoodEntry) => void;
  onBack: () => void;
}

export function MoodTracker({ moodData, onSaveMood, onBack }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<number>(5);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [view, setView] = useState<'log' | 'history'>('log');

  const emotions = [
    { name: 'Happy', emoji: '😊', color: 'bg-yellow-100 hover:bg-yellow-200' },
    { name: 'Sad', emoji: '😢', color: 'bg-blue-100 hover:bg-blue-200' },
    { name: 'Anxious', emoji: '😰', color: 'bg-purple-100 hover:bg-purple-200' },
    { name: 'Angry', emoji: '😠', color: 'bg-red-100 hover:bg-red-200' },
    { name: 'Calm', emoji: '😌', color: 'bg-green-100 hover:bg-green-200' },
    { name: 'Stressed', emoji: '😓', color: 'bg-orange-100 hover:bg-orange-200' },
    { name: 'Excited', emoji: '🤩', color: 'bg-pink-100 hover:bg-pink-200' },
    { name: 'Lonely', emoji: '😔', color: 'bg-gray-100 hover:bg-gray-200' },
    { name: 'Confused', emoji: '😕', color: 'bg-indigo-100 hover:bg-indigo-200' },
    { name: 'Energetic', emoji: '⚡', color: 'bg-yellow-100 hover:bg-yellow-200' }
  ];

  const activities = [
    { name: 'Exercise', emoji: '🏃' },
    { name: 'Social', emoji: '👥' },
    { name: 'Sleep', emoji: '😴' },
    { name: 'School', emoji: '📚' },
    { name: 'Family', emoji: '👨‍👩‍👧' },
    { name: 'Hobbies', emoji: '🎨' },
    { name: 'Meditation', emoji: '🧘' },
    { name: 'Music', emoji: '🎵' },
    { name: 'Gaming', emoji: '🎮' },
    { name: 'Outdoor', emoji: '🌳' }
  ];

  const moodCharacters = [
    { mood: 1, character: SadCharacter, label: 'Very Low', color: 'from-red-500 to-red-600' },
    { mood: 2, character: AngryCharacter, label: 'Low', color: 'from-orange-500 to-red-500' },
    { mood: 3, character: AnxiousCharacter, label: 'Below Average', color: 'from-orange-400 to-orange-500' },
    { mood: 4, character: ConfusedCharacter, label: 'Fair', color: 'from-yellow-400 to-orange-400' },
    { mood: 5, character: ThinkingCharacter, label: 'Okay', color: 'from-yellow-400 to-yellow-500' },
    { mood: 6, character: CalmCharacter, label: 'Good', color: 'from-green-400 to-yellow-400' },
    { mood: 7, character: HappyCharacter, label: 'Very Good', color: 'from-green-500 to-green-600' },
    { mood: 8, character: SupportiveCharacter, label: 'Great', color: 'from-green-600 to-teal-500' },
    { mood: 9, character: ExcitedCharacter, label: 'Excellent', color: 'from-teal-500 to-blue-500' },
    { mood: 10, character: ExcitedCharacter, label: 'Amazing!', color: 'from-blue-500 to-purple-500' }
  ];

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev =>
      prev.includes(emotion)
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    );
  };

  const toggleActivity = (activity: string) => {
    setSelectedActivities(prev =>
      prev.includes(activity)
        ? prev.filter(a => a !== activity)
        : [...prev, activity]
    );
  };

  const handleSave = () => {
    if (selectedEmotions.length === 0) {
      toast.error('Please select at least one emotion');
      return;
    }

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      mood: selectedMood,
      emotions: selectedEmotions,
      activities: selectedActivities,
      notes: notes || undefined
    };

    onSaveMood(newEntry);
    toast.success('Mood logged successfully! 🎉');
    
    // Reset form
    setSelectedMood(5);
    setSelectedEmotions([]);
    setSelectedActivities([]);
    setNotes('');
  };

  const currentCharacter = moodCharacters.find(m => m.mood === selectedMood) || moodCharacters[4];

  return (
    <PageTransition3D>
      <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24 pb-8 overflow-hidden">
        {/* 3D Background */}
        <Animated3DBackground />
        
        {/* Back Button */}
        <FloatingBackButton onBack={onBack} label="Back to Dashboard" onHome={onBack} />
        
        {/* Decorative elements */}
        <RainbowArc className="absolute top-0 left-0 w-96 opacity-20" />
        <HeartPulse className="absolute top-20 right-10 w-24 opacity-30" />
        <SparkleEffect className="absolute bottom-20 left-10 w-20 opacity-30" />
        <FloatingSticker emoji="💖" className="absolute top-32 right-32" delay={0} />
        <FloatingSticker emoji="🌈" className="absolute bottom-48 left-24" delay={1} />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="mb-2 flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-500" />
            Mood Tracker
          </h1>
          <p className="text-gray-600">
            Track your emotions to understand your mental health journey
          </p>
        </motion.div>

        {/* View Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex gap-4 mb-6"
        >
          <Button
            onClick={() => setView('log')}
            variant={view === 'log' ? 'default' : 'outline'}
            className={view === 'log' ? 'bg-gradient-to-r from-purple-500 to-pink-500' : ''}
          >
            Log Mood
          </Button>
          <Button
            onClick={() => setView('history')}
            variant={view === 'history' ? 'default' : 'outline'}
            className={view === 'history' ? 'bg-gradient-to-r from-purple-500 to-pink-500' : ''}
          >
            <CalendarIcon className="w-4 h-4 mr-2" />
            History
          </Button>
        </motion.div>

        <AnimatePresence mode="wait">
          {view === 'log' ? (
            <motion.div
              key="log"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {/* Mood Scale */}
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <CardTitle>How are you feeling? (1-10)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6 items-center">
                    {/* Character Display */}
                    <div className="flex flex-col items-center">
                      <motion.div
                        key={selectedMood}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', damping: 15 }}
                        className="w-48 h-48 mb-4"
                      >
                        <currentCharacter.character />
                      </motion.div>
                      <motion.div
                        key={`label-${selectedMood}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`px-6 py-3 rounded-full bg-gradient-to-r ${currentCharacter.color} text-white shadow-lg`}
                      >
                        {currentCharacter.label}
                      </motion.div>
                    </div>

                    {/* Slider */}
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={selectedMood}
                          onChange={(e) => setSelectedMood(parseInt(e.target.value))}
                          className="w-full h-3 bg-gradient-to-r from-red-300 via-yellow-300 to-green-300 rounded-full appearance-none cursor-pointer"
                          style={{
                            background: `linear-gradient(to right, 
                              rgb(239, 68, 68) 0%, 
                              rgb(251, 146, 60) 30%, 
                              rgb(250, 204, 21) 50%, 
                              rgb(132, 204, 22) 70%, 
                              rgb(34, 197, 94) 100%)`
                          }}
                        />
                        <div className="flex justify-between mt-2 text-sm text-gray-600">
                          <span>😔 1</span>
                          <span className="text-lg bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            {selectedMood}
                          </span>
                          <span>😊 10</span>
                        </div>
                      </div>

                      {/* Mood Scale Visual */}
                      <div className="grid grid-cols-10 gap-1">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <motion.button
                            key={num}
                            onClick={() => setSelectedMood(num)}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            className={`aspect-square rounded-lg flex items-center justify-center transition-all ${
                              selectedMood === num
                                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg scale-110'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {num}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emotions */}
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <CardTitle>What emotions are you experiencing?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {emotions.map((emotion, index) => (
                      <motion.button
                        key={emotion.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleEmotion(emotion.name)}
                        className={`p-4 rounded-2xl border-2 transition-all ${
                          selectedEmotions.includes(emotion.name)
                            ? 'border-purple-500 bg-purple-100 shadow-lg'
                            : `border-gray-200 ${emotion.color}`
                        }`}
                      >
                        <div className="text-4xl mb-2">{emotion.emoji}</div>
                        <div className="text-sm text-gray-700">{emotion.name}</div>
                      </motion.button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Activities */}
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <CardTitle>What activities did you do today?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {activities.map((activity, index) => (
                      <motion.button
                        key={activity.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleActivity(activity.name)}
                        className={`px-4 py-2 rounded-full border-2 transition-all flex items-center gap-2 ${
                          selectedActivities.includes(activity.name)
                            ? 'border-pink-500 bg-pink-100 shadow-md'
                            : 'border-gray-200 bg-white hover:border-pink-300'
                        }`}
                      >
                        <span>{activity.emoji}</span>
                        <span className="text-sm">{activity.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <CardTitle>Additional Notes (Optional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="What's on your mind? Any thoughts you'd like to remember?"
                    className="resize-none"
                    rows={4}
                    maxLength={200}
                  />
                  <p className="text-sm text-gray-500 mt-2 text-right">
                    {notes.length}/200 characters
                  </p>
                </CardContent>
              </Card>

              {/* Save Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={handleSave}
                  className="w-full py-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:opacity-90 text-lg"
                  size="lg"
                >
                  <Save className="w-5 h-5 mr-2" />
                  Save Mood Entry
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                    Mood History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {moodData.length > 0 ? (
                    <div className="space-y-4">
                      {moodData.slice().reverse().map((entry, index) => (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 rounded-xl border-2 border-gray-200 hover:border-purple-300 transition-all"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-br ${
                                moodCharacters.find(m => m.mood === entry.mood)?.color || 'from-gray-400 to-gray-500'
                              }`}>
                                <span className="text-white text-xl">{entry.mood}</span>
                              </div>
                              <div>
                                <p className="text-gray-800">{
                                  moodCharacters.find(m => m.mood === entry.mood)?.label || 'Mood'
                                }</p>
                                <p className="text-sm text-gray-500">
                                  {new Date(entry.date).toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-2">
                              {entry.emotions.map(emotion => (
                                <Badge key={emotion} variant="secondary" className="bg-purple-100 text-purple-700">
                                  {emotions.find(e => e.name === emotion)?.emoji} {emotion}
                                </Badge>
                              ))}
                            </div>
                            
                            {entry.activities.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {entry.activities.map(activity => (
                                  <Badge key={activity} variant="outline" className="border-pink-300 text-pink-700">
                                    {activities.find(a => a.name === activity)?.emoji} {activity}
                                  </Badge>
                                ))}
                              </div>
                            )}
                            
                            {entry.notes && (
                              <p className="text-sm text-gray-600 italic bg-gray-50 p-3 rounded-lg">
                                "{entry.notes}"
                              </p>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-32 h-32 mx-auto mb-4">
                        <ThinkingCharacter />
                      </div>
                      <p className="text-gray-600">No mood entries yet. Start tracking your mood!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </PageTransition3D>
  );
}
