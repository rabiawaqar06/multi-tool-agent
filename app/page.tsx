'use client';

import Link from 'next/link';
import { BookOpen, Timer, Music, Upload, Coffee, Sparkles, Heart, Star } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { motivationalQuotes } from '@/lib/constants';
import { useEffect, useState } from 'react';

export default function Home() {
  const { studyStreak, totalStudyHours, studyPlan } = useStore();
  const [quote, setQuote] = useState(motivationalQuotes[0]);

  useEffect(() => {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    setQuote(randomQuote);
  }, []);

  // Safely check if studyPlan is an array before using .find()
  const todaysPlan = Array.isArray(studyPlan) 
    ? studyPlan.find(day => day.date === new Date().toISOString().split('T')[0])
    : null;
  
  // Safely calculate completed tasks
  const completedToday = todaysPlan?.goals?.filter(g => {
    if (typeof g === 'object' && 'completed' in g) {
      return g.completed;
    }
    return false;
  }).length || 0;
  
  const totalToday = todaysPlan?.goals?.length || 0;

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#FFF8E7' }}>
      {/* Floating doodles background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 text-6xl"
        >
          ☕
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-20 text-5xl"
        >
          📚
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-1/4 text-5xl"
        >
          🌿
        </motion.div>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 right-10 text-4xl"
        >
          ⭐
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0], x: [0, 5, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 right-1/3 text-5xl"
        >
          📝
        </motion.div>
      </div>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: 'rgba(255, 248, 231, 0.95)', borderBottom: '2px solid #C9A66B20' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Coffee className="w-10 h-10" style={{ color: '#C9A66B' }} />
              </motion.div>
              <span className="text-3xl font-bold font-handwritten" style={{ color: '#8B6F47' }}>
                Scholarly
              </span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Sparkles className="w-5 h-5" style={{ color: '#F4A261' }} />
              </motion.div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-sm" style={{ color: '#8B6F47' }}>Study with joy ☕</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mb-4"
          >
            <span className="text-7xl">🦉</span>
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-bold mb-4 font-handwritten" style={{ color: '#8B6F47' }}>
            Welcome to Your Study Café
          </h1>
          <p className="text-2xl mb-8 max-w-2xl mx-auto" style={{ color: '#C9A66B' }}>
            Grab a coffee, settle in, and let's make studying cozy ☕📚
          </p>
          
          {/* Motivational Quote - Sticky Note Style */}
          <motion.div
            initial={{ opacity: 0, rotate: -2 }}
            animate={{ opacity: 1, rotate: 2 }}
            transition={{ delay: 0.3 }}
            whileHover={{ rotate: 0, scale: 1.05 }}
            className="max-w-2xl mx-auto p-8 rounded-2xl shadow-lg sticky-note relative"
          >
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-16 h-8 opacity-30" 
                 style={{ backgroundColor: '#F4A261' }}>
              <div className="w-full h-full" style={{ 
                clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
              }}></div>
            </div>
            <Star className="w-6 h-6 absolute top-4 right-4" style={{ color: '#F4A261' }} />
            <p className="text-xl font-handwritten mb-3" style={{ color: '#4A3F35' }}>
              "{quote.text}"
            </p>
            <p className="text-sm font-semibold" style={{ color: '#8B6F47' }}>— {quote.author}</p>
          </motion.div>
        </motion.div>

        {/* Stats Cards - Coffee Cup Progress */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <StatsCard delay={0.1} label="Study Streak" value={studyStreak} unit="days" icon="🌱" description="Keep watering!" />
          <StatsCard delay={0.2} label="Total Hours" value={totalStudyHours} unit="hrs" icon="☕" description="Cups of focus" />
          <StatsCard delay={0.3} label="Today's Goals" value={`${completedToday}/${totalToday}`} unit="" icon="✨" description="You're amazing!" />
        </div>

        {/* Feature Cards - Note Card Style */}
        <h2 className="text-4xl font-bold font-handwritten text-center mb-8" style={{ color: '#8B6F47' }}>
          Your Study Toolkit ✨
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            href="/upload"
            icon="📤"
            title="Upload Syllabus"
            description="Let AI read your syllabus like a smart study buddy"
            color="#FFD6BA"
            delay={0.1}
          />
          
          <FeatureCard
            href="/study-plan"
            icon="📅"
            title="Study Plan"
            description="Get a personalized roadmap to ace your exams"
            color="#D8A7B1"
            delay={0.2}
          />
          
          <FeatureCard
            href="/pomodoro"
            icon="⏰"
            title="Pomodoro Timer"
            description="Focus sessions with cozy break reminders"
            color="#A8C69F"
            delay={0.3}
          />
          
          <FeatureCard
            href="/playlists"
            icon="�"
            title="Focus Playlists"
            description="Play music while you study with the timer"
            color="#F4A261"
            delay={0.4}
          />
        </div>

        {/* Cozy Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-24 pt-12 pb-8 border-t-2"
          style={{ borderColor: '#C9A66B40' }}
        >
          <div className="text-center">
            <div className="flex justify-center items-center gap-3 mb-4">
              <Coffee className="w-6 h-6" style={{ color: '#C9A66B' }} />
              <p className="text-lg font-handwritten" style={{ color: '#8B6F47' }}>
                Made with ❤️ and lots of coffee
              </p>
              <BookOpen className="w-6 h-6" style={{ color: '#C9A66B' }} />
            </div>
            <p className="text-sm" style={{ color: '#C9A66B' }}>
              Happy studying! Remember to take breaks and stay hydrated ☕
            </p>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}

interface StatsCardProps {
  delay: number;
  label: string;
  value: number | string;
  unit: string;
  icon: string;
  description: string;
}

function StatsCard({ delay, label, value, unit, icon, description }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -8, rotate: 1 }}
      className="p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all coffee-stain relative overflow-hidden"
      style={{ 
        backgroundColor: '#FFFFFF',
        border: '3px solid #FFD6BA'
      }}
    >
      <motion.div
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        className="text-6xl mb-4"
      >
        {icon}
      </motion.div>
      <div>
        <p className="text-sm font-semibold mb-2" style={{ color: '#C9A66B' }}>{label}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold font-handwritten" style={{ color: '#8B6F47' }}>
            {value}
          </span>
          {unit && <span className="text-2xl font-handwritten" style={{ color: '#C9A66B' }}>{unit}</span>}
        </div>
        <p className="text-sm mt-2 font-handwritten" style={{ color: '#E07A5F' }}>{description}</p>
      </div>
    </motion.div>
  );
}

interface FeatureCardProps {
  href: string;
  icon: string;
  title: string;
  description: string;
  color: string;
  delay: number;
}

function FeatureCard({ href, icon, title, description, color, delay }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -10, rotate: -2 }}
    >
      <Link href={href}>
        <div 
          className="group p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer h-full relative overflow-hidden"
          style={{ 
            backgroundColor: color,
            border: '3px solid rgba(139, 111, 71, 0.2)'
          }}
        >
          {/* Tape effect at top */}
          <div 
            className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-20 h-6 opacity-40"
            style={{ backgroundColor: '#F4A261', clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)' }}
          ></div>
          
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="text-6xl mb-6 group-hover:scale-110 transition-transform"
          >
            {icon}
          </motion.div>
          <h3 className="text-2xl font-bold mb-3 font-handwritten" style={{ color: '#4A3F35' }}>
            {title}
          </h3>
          <p className="text-base leading-relaxed" style={{ color: '#8B6F47' }}>
            {description}
          </p>
          
          {/* Cute arrow doodle */}
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="absolute bottom-4 right-4"
          >
            <span className="text-2xl">→</span>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
}
