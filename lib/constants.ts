import { FocusPlaylist } from './types';

export const focusPlaylists: FocusPlaylist[] = [
  {
    id: 1,
    name: "Deep Focus",
    description: "Ambient and post-rock for intense concentration",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DWZeKCadgRdKQ",
    genre: "Ambient",
    mood: "Calm",
    thumbnail: "/playlists/deep-focus.jpg",
    duration: "3h 12m"
  },
  {
    id: 2,
    name: "Intense Studying",
    description: "Instrumental and electronic beats",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX8NTLI2TtZa6",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DX8NTLI2TtZa6",
    genre: "Electronic",
    mood: "Energetic",
    thumbnail: "/playlists/intense-studying.jpg",
    duration: "2h 45m"
  },
  {
    id: 3,
    name: "Peaceful Piano",
    description: "Gentle piano pieces for relaxed studying",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO",
    genre: "Classical",
    mood: "Peaceful",
    thumbnail: "/playlists/peaceful-piano.jpg",
    duration: "4h 30m"
  },
  {
    id: 4,
    name: "Lofi Beats",
    description: "Chill lo-fi hip hop beats to study to",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DWWQRwui0ExPn",
    genre: "Lo-fi",
    mood: "Chill",
    thumbnail: "/playlists/lofi-beats.jpg",
    duration: "3h 55m"
  },
  {
    id: 5,
    name: "Brain Food",
    description: "Electro-acoustic for productive focus",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DWXLeA8Omikj7",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DWXLeA8Omikj7",
    genre: "Electronic",
    mood: "Focused",
    thumbnail: "/playlists/brain-food.jpg",
    duration: "2h 20m"
  },
  {
    id: 6,
    name: "Jazz Vibes",
    description: "Smooth jazz for sophisticated study sessions",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX0SM0LYsmbMT",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DX0SM0LYsmbMT",
    genre: "Jazz",
    mood: "Smooth",
    thumbnail: "/playlists/jazz-vibes.jpg",
    duration: "3h 18m"
  }
];

export const motivationalQuotes = [
  { text: "Success is the sum of small efforts repeated day in and day out", category: "motivation", author: "Robert Collier" },
  { text: "Your only limit is your mind", category: "focus", author: "Anonymous" },
  { text: "The expert in anything was once a beginner", category: "motivation", author: "Helen Hayes" },
  { text: "Don't watch the clock; do what it does. Keep going", category: "focus", author: "Sam Levenson" },
  { text: "The secret of getting ahead is getting started", category: "motivation", author: "Mark Twain" },
  { text: "It always seems impossible until it's done", category: "exam", author: "Nelson Mandela" },
  { text: "Study while others are sleeping; work while others are loafing", category: "late-night", author: "William A. Ward" },
  { text: "The beautiful thing about learning is that no one can take it away from you", category: "motivation", author: "B.B. King" },
  { text: "Success doesn't come from what you do occasionally, it comes from what you do consistently", category: "motivation", author: "Marie Forleo" },
  { text: "Start where you are. Use what you have. Do what you can", category: "motivation", author: "Arthur Ashe" },
];

export const achievements = [
  { id: "first-steps", name: "First Steps", description: "Complete first study session", icon: "🎯", threshold: 1 },
  { id: "focused-mind", name: "Focused Mind", description: "Complete 5 Pomodoro sessions in a day", icon: "🧠", threshold: 5 },
  { id: "week-warrior", name: "Week Warrior", description: "Study 7 days in a row", icon: "⚔️", threshold: 7 },
  { id: "early-bird", name: "Early Bird", description: "Start studying before 8 AM", icon: "🌅", threshold: 1 },
  { id: "night-owl", name: "Night Owl", description: "Study session after 10 PM", icon: "🦉", threshold: 1 },
  { id: "marathon", name: "Marathon", description: "Study for 8+ hours in a day", icon: "🏃", threshold: 8 },
  { id: "consistent", name: "Consistent", description: "Complete all daily goals for a week", icon: "💪", threshold: 7 },
];
