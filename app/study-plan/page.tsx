'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Calendar, ArrowRight, ArrowLeft, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import confetti from 'canvas-confetti';

export default function StudyPlanPage() {
  const router = useRouter();
  const { setStudyPlan, toggleTaskComplete, studyPlan } = useStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [preferences, setPreferences] = useState({
    hoursPerDay: 3,
    preferredTimes: ['morning'],
    daysOff: ['Sunday'],
  });
  const [syllabusData, setSyllabusData] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem('syllabusData');
    if (stored) {
      const data = JSON.parse(stored);
      console.log('📚 Loaded syllabus data from localStorage:', data);
      setSyllabusData(data);
    } else {
      console.log('⚠️ No syllabus data found in localStorage');
    }
    console.log('📊 Current studyPlan state:', studyPlan);
  }, []);

  const handleGenerate = async () => {
    if (!syllabusData) {
      alert('Please upload a syllabus first');
      return;
    }

    setIsGenerating(true);

    try {
      console.log('Starting study plan generation with data:', { syllabusData, preferences });
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syllabusData, preferences }),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Plan generation failed:', errorData);
        throw new Error(errorData.error || 'Failed to generate plan');
      }

      const data = await response.json();
      console.log('Study plan generated successfully:', data);
      // Extract the days array from the studyPlan object
      const daysArray = data.studyPlan?.days || [];
      console.log('Extracted days array:', daysArray);
      setStudyPlan(daysArray);
    } catch (error) {
      console.error('Error generating plan:', error);
      alert(error instanceof Error ? error.message : 'Failed to generate study plan. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (!syllabusData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center relative" style={{ backgroundColor: '#0F172A' }}>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-8xl mb-6"
        >
          📚
        </motion.div>
        <div className="text-center p-12 rounded-3xl" style={{ backgroundColor: '#1A202C', border: '3px solid #2D3748' }}>
          <p className="text-2xl font-handwritten mb-6" style={{ color: '#FFF8E7' }}>
            Oops! We need your syllabus first 😊
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center px-8 py-4 rounded-2xl font-semibold text-lg hover:scale-105 transition-transform"
            style={{ backgroundColor: '#48BB78', color: '#FFFFFF', border: '2px solid #2D3748' }}
          >
            📤 Upload Syllabus
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 relative" style={{ backgroundColor: '#0F172A' }}>
      {/* Floating doodles */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="fixed top-20 right-10 text-5xl opacity-10 pointer-events-none"
      >
        ⭐
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full hover:scale-105 transition-transform font-handwritten text-lg"
          style={{ color: '#FFF8E7', backgroundColor: '#2D3748' }}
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
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-7xl mb-4"
          >
            📅
          </motion.div>
          <h1 className="text-5xl font-bold mb-4 font-handwritten" style={{ color: '#FFF8E7' }}>
            Your Study Roadmap
          </h1>
          <p className="text-xl" style={{ color: '#A8C69F' }}>
            Let's plan your path to success! ✨
          </p>
        </motion.div>

        {!Array.isArray(studyPlan) || studyPlan.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-3xl"
            style={{
              backgroundColor: '#1A202C',
              border: '3px solid #2D3748',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
            }}
          >
            <h2 className="text-3xl font-bold font-handwritten mb-8" style={{ color: '#FFF8E7' }}>
              Tell us about yourself! ☕
            </h2>

            <div className="space-y-8 mb-10">
              <div>
                <label className="block text-xl font-handwritten mb-4" style={{ color: '#A8C69F' }}>
                  ⏰ Study Hours Per Day: <span className="font-bold" style={{ color: '#FFF8E7' }}>{preferences.hoursPerDay}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={preferences.hoursPerDay}
                  onChange={(e) =>
                    setPreferences({ ...preferences, hoursPerDay: parseInt(e.target.value) })
                  }
                  className="w-full h-3 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #48BB78 0%, #48BB78 ${(preferences.hoursPerDay / 12) * 100}%, #2D3748 ${(preferences.hoursPerDay / 12) * 100}%, #2D3748 100%)`
                  }}
                />
                <div className="flex justify-between text-sm mt-2" style={{ color: '#A8C69F' }}>
                  <span>1 hr</span>
                  <span>12 hrs</span>
                </div>
              </div>

              <div>
                <label className="block text-xl font-handwritten mb-4" style={{ color: '#A8C69F' }}>
                  🌅 When do you study best?
                </label>
                <div className="flex gap-4">
                  {[
                    { time: 'morning', emoji: '🌅', label: 'Morning' },
                    { time: 'afternoon', emoji: '☀️', label: 'Afternoon' },
                    { time: 'evening', emoji: '🌙', label: 'Evening' }
                  ].map(({ time, emoji, label }) => (
                    <button
                      key={time}
                      onClick={() => {
                        const times = preferences.preferredTimes.includes(time)
                          ? preferences.preferredTimes.filter((t) => t !== time)
                          : [...preferences.preferredTimes, time];
                        setPreferences({ ...preferences, preferredTimes: times });
                      }}
                      className={`flex-1 px-6 py-4 rounded-2xl font-semibold capitalize transition-all hover:scale-105 ${
                        preferences.preferredTimes.includes(time) ? 'ring-4 ring-green-500' : ''
                      }`}
                      style={{
                        backgroundColor: preferences.preferredTimes.includes(time) ? '#48BB78' : '#2D3748',
                        color: preferences.preferredTimes.includes(time) ? '#FFFFFF' : '#A8C69F',
                        border: '2px solid #4A5568',
                        boxShadow: preferences.preferredTimes.includes(time) ? '0 4px 15px rgba(72, 187, 120, 0.4)' : '0 2px 10px rgba(0, 0, 0, 0.2)'
                      }}
                    >
                      <div className="text-3xl mb-2">{emoji}</div>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              onClick={handleGenerate}
              disabled={isGenerating}
              whileHover={{ scale: isGenerating ? 1 : 1.05 }}
              whileTap={{ scale: isGenerating ? 1 : 0.95 }}
              className="w-full px-6 py-5 rounded-2xl font-bold text-xl font-handwritten disabled:opacity-50 transition-all flex items-center justify-center gap-3"
              style={{
                backgroundColor: '#48BB78',
                color: '#FFFFFF',
                border: '2px solid #2D3748',
                boxShadow: '0 4px 15px rgba(72, 187, 120, 0.4)'
              }}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  AI is brewing your plan... ☕
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  Create My Study Plan! <ArrowRight className="w-6 h-6" />
                </>
              )}
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl text-center"
              style={{
                backgroundColor: '#2D3748',
                border: '2px solid #4A5568',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
              }}
            >
              <h2 className="text-3xl font-bold font-handwritten mb-2" style={{ color: '#FFF8E7' }}>
                ☕ Your 18-Day Study Journey
              </h2>
              <p className="text-lg" style={{ color: '#A8C69F' }}>
                3 hours per day • Morning study sessions • Ready for October 28 Midterm 🎯
              </p>
            </motion.div>

            {Array.isArray(studyPlan) && studyPlan.map((day, index) => (
              <motion.div
                key={day.date}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: '#1A202C',
                  border: '2px solid #2D3748',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)'
                }}
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b-2" style={{ borderColor: '#2D3748' }}>
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">📅</div>
                    <div>
                      <h3 className="text-2xl font-bold" style={{ color: '#FFF8E7' }}>
                        Day {day.day} - {day.topic}
                      </h3>
                      <p className="text-sm" style={{ color: '#A8C69F' }}>
                        {day.date} • {day.estimatedHours} hours • Morning Session
                      </p>
                    </div>
                  </div>
                  <div className="text-sm px-4 py-2 rounded-full font-semibold" style={{ backgroundColor: '#2D3748', color: '#FFD6BA' }}>
                    ⏰ {day.estimatedHours}h
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: '#C9A66B' }}>
                    <span>🎯</span> Study Goals
                  </h4>
                  <div className="space-y-3">
                    {day.goals && day.goals.map((goalText, goalIndex) => {
                      const goalId = `${day.date}-goal-${goalIndex}`;
                      const isCompleted = day.goals.some((g: any) => g.id === goalId && g.completed);
                      
                      const handleCheck = () => {
                        toggleTaskComplete(day.date, goalId);
                        if (!isCompleted) {
                          confetti({
                            particleCount: 50,
                            spread: 60,
                            origin: { y: 0.6 },
                            colors: ['#A8C69F', '#FFD6BA', '#F4A261']
                          });
                        }
                      };

                      return (
                        <motion.div
                          key={goalId}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: (index * 0.05) + (goalIndex * 0.02) }}
                          className="flex items-start gap-4 p-4 rounded-xl transition-all hover:scale-[1.01] cursor-pointer"
                          onClick={handleCheck}
                          style={{
                            backgroundColor: isCompleted ? '#2D4A3E' : '#2D3748',
                            border: `2px solid ${isCompleted ? '#48BB78' : '#4A5568'}`
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={isCompleted}
                            onChange={handleCheck}
                            onClick={(e) => e.stopPropagation()}
                            className="mt-1 w-5 h-5 cursor-pointer"
                            style={{ accentColor: '#48BB78' }}
                          />
                          <div className="flex-1">
                            <p 
                              className={`text-base ${isCompleted ? 'line-through opacity-60' : ''}`} 
                              style={{ color: '#E2E8F0' }}
                            >
                              {isCompleted && <span className="mr-2">✅</span>}
                              {typeof goalText === 'string' ? goalText : (typeof goalText === 'object' && goalText.topic ? goalText.topic : String(goalText))}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {day.practiceProblems && day.practiceProblems.length > 0 && (
                  <div className="mb-6 p-4 rounded-xl" style={{ backgroundColor: '#2D3748' }}>
                    <h4 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: '#F4A261' }}>
                      <span>💻</span> Practice Problems
                    </h4>
                    <ul className="space-y-2">
                      {day.practiceProblems.map((problem: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-sm" style={{ color: '#CBD5E0' }}>
                          <span style={{ color: '#F4A261' }}>→</span>
                          {problem}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {day.learningTechnique && (
                  <div className="p-4 rounded-xl" style={{ backgroundColor: '#2D3748', border: '2px solid #4A5568' }}>
                    <p className="text-sm flex items-center gap-2" style={{ color: '#A8C69F' }}>
                      <span>🧠</span>
                      <strong>Learning Strategy:</strong> {day.learningTechnique}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
