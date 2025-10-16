import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function getRandomQuote(category?: string) {
  const quotes = [
    { text: "Success is the sum of small efforts repeated day in and day out", category: "motivation", author: "Robert Collier" },
    { text: "Your only limit is your mind", category: "focus", author: "Anonymous" },
  ];
  
  const filtered = category ? quotes.filter(q => q.category === category) : quotes;
  return filtered[Math.floor(Math.random() * filtered.length)];
}
