# Smart Study Session Orchestrator

An AI-powered study planning application that helps students manage their academic workload with personalized study schedules, Pomodoro timers, and curated focus playlists.

## Features

- **📚 AI Syllabus Analysis**: Upload your syllabus and let Gemini AI extract exams, assignments, and deadlines
- **📅 Personalized Study Plans**: Get AI-generated day-by-day study schedules tailored to your preferences
- **⏱️ Pomodoro Timer**: Stay focused with customizable Pomodoro sessions
- **🎵 Spotify Integration**: Real-time playlist data, search, and recommendations via Spotify Web API
- **📊 Productivity Tracking**: Monitor your focus time with RescueTime API integration
- **📈 Progress Analytics**: Track your study streak, completion rates, and productivity pulse
- **☕ Cozy Café Theme**: Warm, inviting design that makes studying feel comfortable
- **✨ Smooth Animations**: Delightful user experience with Framer Motion

## Demo

<!-- Add your project screenshots here -->
<!-- Recommended: Upload images to your GitHub repository in a /screenshots folder -->
[![Demo Preview](https://i.postimg.cc/sDgjGvMJ/Screenshot-from-2025-10-16-21-30-39.png)](https://youtu.be/V5ZURQraS1M)


## Tech Stack

### Frontend
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Zustand (State Management)
- Lucide React Icons

### APIs Integrated
- **Gemini 1.5 Flash API** - AI-powered syllabus analysis and study plan generation
- **Spotify Web API** - Dynamic playlist data, search, and music recommendations
- **RescueTime API** - Productivity tracking and focus time analytics (optional)

## Getting Started

### Prerequisites

- Node.js 20+ installed
- API keys for:
  - **Gemini API** (required) - [Get it here](https://aistudio.google.com/app/apikey)
  - **Spotify API**  - [Register app here](https://developer.spotify.com/dashboard)
  - **RescueTime API** - [Get key here](https://www.rescuetime.com/anapi/setup/overview)

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the root directory and add your API keys:

```env
# Required: Gemini AI API
GEMINI_API_KEY=your_gemini_api_key_here

# Required: Spotify API (for dynamic playlists)
SPOTIFY_CLIENT_ID=your_spotify_client_id_here
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here

# Optional: RescueTime API (for productivity tracking)
RESCUETIME_API_KEY=your_rescuetime_api_key_here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

#### Getting API Keys:

**Gemini API** (Required):
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Get API Key"
3. Copy and paste into `.env.local`

**Spotify API** (Optional):
1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Click "Create App"
3. Set Redirect URI: `http://127.0.0.1:3000/api/auth/callback/spotify` (Use 127.0.0.1, not localhost!)
4. Copy Client ID and Client Secret

**RescueTime API** (Optional):
1. Sign up at [RescueTime](https://www.rescuetime.com/)
2. Go to [API Setup](https://www.rescuetime.com/anapi/setup/overview)
3. Copy your API key

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. **Upload Syllabus**: Navigate to the Upload page and drag-drop your course syllabus (image or PDF)
2. **AI Analysis**: The app uses Gemini AI to extract course info, exam dates, and assignments
3. **Configure Preferences**: Set your daily study hours and preferred study times
4. **Generate Plan**: Get a personalized day-by-day study schedule
5. **Use Pomodoro Timer**: Focus on tasks with the built-in Pomodoro timer
6. **Browse Music**: Explore dynamic Spotify playlists with real-time data
7. **Track Progress**: View productivity analytics and study streaks

## API Features

### 🤖 Gemini AI
- Extracts course information from syllabus images
- Identifies exam dates and assignments
- Generates personalized study schedules
- Adapts to your study preferences

### 🎵 Spotify Web API
- **Dynamic Playlist Data**: Get real-time track counts and durations
- **Search Functionality**: Find study playlists by mood or genre
- **Smart Recommendations**: AI-powered music suggestions for focus
- **Track Information**: See what's playing with artist and album details

### 📊 RescueTime API (Optional)
- **Productivity Pulse**: See your daily focus score (0-100)
- **Time Tracking**: Monitor how much time you spend studying
- **Weekly Analytics**: View 7-day productivity trends
- **Category Insights**: Understand where your time goes

## API Endpoints

### Gemini AI
- `POST /api/analyze-syllabus` - Analyze uploaded syllabus
- `POST /api/generate-plan` - Generate study plan

### Spotify
- `GET /api/spotify/playlist?id={id}` - Get playlist details
- `GET /api/spotify/search?q={query}` - Search for playlists
- `GET /api/spotify/recommendations?genres={genres}` - Get music recommendations

### RescueTime
- `GET /api/rescuetime/daily?date={date}` - Daily productivity summary
- `GET /api/rescuetime/weekly` - 7-day productivity data
- `GET /api/rescuetime/pulse` - Current productivity pulse score

## Project Structure

```
study-orchestrator/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── upload/            # Syllabus upload page
│   ├── study-plan/        # Study plan page
│   ├── pomodoro/          # Pomodoro timer page
│   └── playlists/         # Focus playlists page
├── components/            # React components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions and constants
├── store/                 # Zustand state management
└── public/                # Static assets
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
