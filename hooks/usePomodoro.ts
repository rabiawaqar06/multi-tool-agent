import { useState, useEffect, useCallback } from 'react';

interface PomodoroSettings {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  sessionsUntilLongBreak: number;
}

export function usePomodoro(settings: PomodoroSettings) {
  const [timeLeft, setTimeLeft] = useState(settings.workDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleSessionComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const handleSessionComplete = () => {
    setIsActive(false);
    
    if (mode === 'work') {
      const newCount = sessionCount + 1;
      setSessionCount(newCount);
      
      if (newCount % settings.sessionsUntilLongBreak === 0) {
        setMode('longBreak');
        setTimeLeft(settings.longBreakDuration * 60);
      } else {
        setMode('shortBreak');
        setTimeLeft(settings.shortBreakDuration * 60);
      }
    } else {
      setMode('work');
      setTimeLeft(settings.workDuration * 60);
    }
    
    playNotificationSound();
    showNotification();
  };

  const playNotificationSound = () => {
    const audio = new Audio('/sounds/timer-complete.mp3');
    audio.play().catch(() => {});
  };

  const showNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Pomodoro Timer', {
        body: mode === 'work' ? 'Time for a break!' : 'Time to focus!',
        icon: '/icon.png',
      });
    }
  };

  const start = useCallback(() => setIsActive(true), []);
  const pause = useCallback(() => setIsActive(false), []);
  const reset = useCallback(() => {
    setIsActive(false);
    setTimeLeft(settings.workDuration * 60);
    setMode('work');
  }, [settings.workDuration]);

  const skip = useCallback(() => {
    handleSessionComplete();
  }, [mode, sessionCount]);

  return {
    timeLeft,
    isActive,
    mode,
    sessionCount,
    start,
    pause,
    reset,
    skip,
  };
}
