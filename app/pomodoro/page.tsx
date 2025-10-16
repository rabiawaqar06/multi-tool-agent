'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Play, Pause, RotateCcw, SkipForward, Coffee, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePomodoro } from '@/hooks/usePomodoro';
import { formatTime } from '@/lib/utils';
import confetti from 'canvas-confetti';

export default function PomodoroPage() {
  const [settings, setSettings] = useState({
    workDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    sessionsUntilLongBreak: 4,
  });

  const { timeLeft, isActive, mode, sessionCount, start, pause, reset, skip } =
    usePomodoro(settings);

  useEffect(() => {
    if (timeLeft === 0 && mode === 'work') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [timeLeft, mode]);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const progress = ((settings[`${mode}Duration`] * 60 - timeLeft) / (settings[`${mode}Duration`] * 60)) * 100;

  return (
    <div className="min-h-screen py-12 relative" style={{ backgroundColor: '#FFF8E7' }}>
      {/* Steam animations */}
      {isActive && (
        <>
          <motion.div
            animate={{ y: [-20, -60], opacity: [0.6, 0], scale: [1, 1.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0 }}
            className="fixed top-40 left-1/4 text-4xl pointer-events-none"
          >
            ☁️
          </motion.div>
          <motion.div
            animate={{ y: [-20, -60], opacity: [0.6, 0], scale: [1, 1.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            className="fixed top-40 right-1/4 text-4xl pointer-events-none"
          >
            ☁️
          </motion.div>
        </>
      )}

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full hover:scale-105 transition-transform font-handwritten text-lg"
          style={{ color: '#8B6F47', backgroundColor: '#FFD6BA' }}
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Café
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
            className="text-7xl mb-4"
          >
            ☕
          </motion.div>
          <h1 className="text-5xl font-bold mb-4 font-handwritten" style={{ color: '#8B6F47' }}>
            Focus Time
          </h1>
          <p className="text-xl" style={{ color: '#C9A66B' }}>
            Work in cozy 25-minute sprints ✨
          </p>
        </motion.div>

        <div className="p-10 rounded-3xl coffee-stain" style={{
          backgroundColor: '#FFFFFF',
          border: '3px solid #FFD6BA',
          boxShadow: '0 10px 30px rgba(139, 111, 71, 0.15)'
        }}>
          {/* Mode Indicator */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-handwritten text-2xl font-bold"
              style={{
                backgroundColor: mode === 'work' ? '#A8C69F' : '#FFD6BA',
                color: '#4A3F35',
                border: '3px solid rgba(139, 111, 71, 0.2)'
              }}
            >
              {mode === 'work' ? (
                <>
                  <span className="text-3xl">📚</span>
                  Time to Focus!
                </>
              ) : (
                <>
                  <Coffee className="w-7 h-7" />
                  Take a Break
                </>
              )}
            </motion.div>
            <p className="mt-4 text-lg font-handwritten" style={{ color: '#C9A66B' }}>
              Session {sessionCount} • {settings.sessionsUntilLongBreak - (sessionCount % settings.sessionsUntilLongBreak)} until long break ☕
            </p>
          </div>

          {/* Timer Display - Coffee Cup */}
          <div className="relative mb-12">
            <div className="w-full max-w-md mx-auto relative">
              {/* Coffee Cup SVG */}
              <svg className="w-full" viewBox="0 0 200 220">
                {/* Cup body */}
                <path
                  d="M 40 60 L 30 180 Q 30 200 50 200 L 150 200 Q 170 200 170 180 L 160 60 Z"
                  fill="#FFFFFF"
                  stroke="#C9A66B"
                  strokeWidth="4"
                />
                {/* Handle */}
                <path
                  d="M 170 90 Q 190 90 190 110 Q 190 130 170 130"
                  fill="none"
                  stroke="#C9A66B"
                  strokeWidth="4"
                />
                {/* Coffee fill based on progress */}
                <path
                  d={`M 40 ${60 + (120 * (1 - progress / 100))} L 30 180 Q 30 200 50 200 L 150 200 Q 170 200 170 180 L 160 ${60 + (120 * (1 - progress / 100))} Z`}
                  fill="#C9A66B"
                  opacity="0.7"
                />
              </svg>
              
              {/* Timer text overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: isActive ? [1, 1.05, 1] : 1 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-center"
                >
                  <div className="text-6xl font-bold font-handwritten" style={{ color: '#8B6F47' }}>
                    {formatTime(timeLeft)}
                  </div>
                  {isActive && (
                    <motion.div
                      animate={{ y: [-5, -15] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-2xl"
                    >
                      ☁️
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </div>
          </div>

          {/* Controls - Cozy Buttons */}
          <div className="flex items-center justify-center gap-6 mb-10">
            <motion.button
              onClick={reset}
              whileHover={{ scale: 1.1, rotate: -90 }}
              whileTap={{ scale: 0.9 }}
              className="p-5 rounded-full transition-all"
              style={{
                backgroundColor: '#D8A7B1',
                color: '#4A3F35',
                border: '3px solid rgba(139, 111, 71, 0.2)',
                boxShadow: '0 4px 15px rgba(216, 167, 177, 0.3)'
              }}
              aria-label="Reset"
            >
              <RotateCcw className="w-7 h-7" />
            </motion.button>

            <motion.button
              onClick={isActive ? pause : start}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-8 rounded-full transition-all"
              style={{
                backgroundColor: '#A8C69F',
                color: '#4A3F35',
                border: '4px solid rgba(139, 111, 71, 0.2)',
                boxShadow: '0 6px 20px rgba(168, 198, 159, 0.4)'
              }}
              aria-label={isActive ? 'Pause' : 'Start'}
            >
              {isActive ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10" />}
            </motion.button>

            <motion.button
              onClick={skip}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-5 rounded-full transition-all"
              style={{
                backgroundColor: '#FFD6BA',
                color: '#4A3F35',
                border: '3px solid rgba(139, 111, 71, 0.2)',
                boxShadow: '0 4px 15px rgba(255, 214, 186, 0.3)'
              }}
              aria-label="Skip"
            >
              <SkipForward className="w-7 h-7" />
            </motion.button>
          </div>

          {/* Settings - Cozy Style */}
          <div className="pt-8 space-y-6" style={{ borderTop: '3px dashed #FFD6BA' }}>
            <h3 className="font-handwritten text-2xl mb-6 flex items-center gap-2" style={{ color: '#8B6F47' }}>
              <span className="text-3xl">⚙️</span>
              Adjust Your Timer
            </h3>

            <div>
              <label className="block text-lg font-handwritten mb-3 flex items-center justify-between" style={{ color: '#C9A66B' }}>
                <span>☕ Work Duration</span>
                <span className="text-2xl font-bold" style={{ color: '#8B6F47' }}>{settings.workDuration} min</span>
              </label>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={settings.workDuration}
                onChange={(e) =>
                  setSettings({ ...settings, workDuration: parseInt(e.target.value) })
                }
                className="w-full h-3 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #A8C69F 0%, #A8C69F ${((settings.workDuration - 15) / (60 - 15)) * 100}%, #FFD6BA ${((settings.workDuration - 15) / (60 - 15)) * 100}%, #FFD6BA 100%)`
                }}
                disabled={isActive}
              />
            </div>

            <div>
              <label className="block text-lg font-handwritten mb-3 flex items-center justify-between" style={{ color: '#C9A66B' }}>
                <span>✨ Short Break</span>
                <span className="text-2xl font-bold" style={{ color: '#8B6F47' }}>{settings.shortBreakDuration} min</span>
              </label>
              <input
                type="range"
                min="3"
                max="10"
                value={settings.shortBreakDuration}
                onChange={(e) =>
                  setSettings({ ...settings, shortBreakDuration: parseInt(e.target.value) })
                }
                className="w-full h-3 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #FFD6BA 0%, #FFD6BA ${((settings.shortBreakDuration - 3) / (10 - 3)) * 100}%, #D8A7B1 ${((settings.shortBreakDuration - 3) / (10 - 3)) * 100}%, #D8A7B1 100%)`
                }}
                disabled={isActive}
              />
            </div>

            <div>
              <label className="block text-lg font-handwritten mb-3 flex items-center justify-between" style={{ color: '#C9A66B' }}>
                <span>🌟 Long Break</span>
                <span className="text-2xl font-bold" style={{ color: '#8B6F47' }}>{settings.longBreakDuration} min</span>
              </label>
              <input
                type="range"
                min="15"
                max="30"
                step="5"
                value={settings.longBreakDuration}
                onChange={(e) =>
                  setSettings({ ...settings, longBreakDuration: parseInt(e.target.value) })
                }
                className="w-full h-3 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #D8A7B1 0%, #D8A7B1 ${((settings.longBreakDuration - 15) / (30 - 15)) * 100}%, #FFD6BA ${((settings.longBreakDuration - 15) / (30 - 15)) * 100}%, #FFD6BA 100%)`
                }}
                disabled={isActive}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
