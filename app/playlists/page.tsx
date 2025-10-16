'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Music, Heart, ArrowLeft, Shuffle, Play, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { focusPlaylists } from '@/lib/constants';
import { useStore } from '@/store/useStore';
import { extractPlaylistId } from '@/lib/spotify';

// Helper function for vinyl record colors
const getVinylColor = (mood: string) => {
  const colors: { [key: string]: string } = {
    Calm: '#D8A7B1',
    Energetic: '#F4A261',
    Peaceful: '#A8C69F',
    Chill: '#C9A66B',
    Focused: '#A8C69F',
    Smooth: '#FFD6BA'
  };
  return colors[mood] || '#C9A66B';
};

interface PlaylistData {
  id: string;
  name: string;
  trackCount?: number;
  totalDuration?: string;
  images?: any[];
  loading?: boolean;
}

export default function PlaylistsPage() {
  const [selectedMood, setSelectedMood] = useState<string>('All');
  const [selectedPlaylist, setSelectedPlaylist] = useState<number | null>(null);
  const [playlistsData, setPlaylistsData] = useState<{ [key: number]: PlaylistData }>({});
  const [isLoadingData, setIsLoadingData] = useState(false);
  const { favoritePlaylists, toggleFavoritePlaylist } = useStore();

  const moods = ['All', 'Calm', 'Energetic', 'Peaceful', 'Chill', 'Focused', 'Smooth'];

  const filteredPlaylists =
    selectedMood === 'All'
      ? focusPlaylists
      : focusPlaylists.filter((p) => p.mood === selectedMood);

  const randomPlaylist = () => {
    const random = focusPlaylists[Math.floor(Math.random() * focusPlaylists.length)];
    setSelectedPlaylist(random.id);
  };

  // Fetch playlist data from Spotify API
  useEffect(() => {
    const fetchPlaylistData = async () => {
      setIsLoadingData(true);
      
      for (const playlist of focusPlaylists) {
        const playlistId = extractPlaylistId(playlist.spotifyUrl);
        if (playlistId && !playlistsData[playlist.id]) {
          try {
            const response = await fetch(`/api/spotify/playlist?id=${playlistId}`);
            if (response.ok) {
              const data = await response.json();
              
              // Calculate total duration
              const totalMs = data.tracks?.items?.reduce((acc: number, item: any) => 
                acc + (item.duration_ms || 0), 0
              ) || 0;
              const hours = Math.floor(totalMs / (1000 * 60 * 60));
              const minutes = Math.floor((totalMs % (1000 * 60 * 60)) / (1000 * 60));
              const durationStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
              
              setPlaylistsData(prev => ({
                ...prev,
                [playlist.id]: {
                  id: playlistId,
                  name: data.name,
                  trackCount: data.tracks?.total || 0,
                  totalDuration: durationStr,
                  images: data.images,
                  loading: false
                }
              }));
            }
          } catch (error) {
            console.error(`Error fetching playlist ${playlist.id}:`, error);
          }
        }
      }
      
      setIsLoadingData(false);
    };

    fetchPlaylistData();
  }, []);

  return (
    <div className="min-h-screen py-12 relative" style={{ backgroundColor: '#FFF8E7' }}>
      {/* Floating music notes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0 }}
          className="absolute top-20 left-10 text-6xl opacity-20"
        >
          🎵
        </motion.div>
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute top-40 right-20 text-5xl opacity-20"
        >
          🎶
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
          className="absolute bottom-40 left-1/4 text-6xl opacity-20"
        >
          🎵
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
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
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-7xl mb-4"
          >
            🎧
          </motion.div>
          <h1 className="text-6xl font-bold mb-4 font-handwritten" style={{ color: '#8B6F47' }}>
            Music Corner
          </h1>
          <p className="text-2xl font-handwritten mb-6" style={{ color: '#C9A66B' }}>
            Your perfect study soundtrack ☕✨
          </p>

          <motion.button
            onClick={randomPlaylist}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-handwritten text-xl font-bold transition-all"
            style={{
              backgroundColor: '#A8C69F',
              color: '#4A3F35',
              border: '3px solid rgba(139, 111, 71, 0.2)',
              boxShadow: '0 4px 15px rgba(168, 198, 159, 0.3)'
            }}
          >
            <Shuffle className="w-6 h-6" />
            Surprise Me! 🎲
          </motion.button>
        </motion.div>

        {/* Mood Filters - Sticky Note Style */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {moods.map((mood) => (
            <motion.button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              whileHover={{ rotate: selectedMood === mood ? 0 : 3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 rounded-2xl font-handwritten text-lg font-bold transition-all ${
                selectedMood === mood
                  ? 'paper-texture'
                  : ''
              }`}
              style={{
                backgroundColor: selectedMood === mood ? '#A8C69F' : '#FFFFFF',
                color: '#4A3F35',
                border: `3px solid ${selectedMood === mood ? '#8B6F47' : '#FFD6BA'}`,
                boxShadow: selectedMood === mood 
                  ? '0 6px 20px rgba(168, 198, 159, 0.4)' 
                  : '0 4px 15px rgba(255, 214, 186, 0.2)'
              }}
            >
              {mood}
            </motion.button>
          ))}
        </div>

        {/* Playlist Grid - Vinyl Record Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredPlaylists.map((playlist, index) => (
              <motion.div
                key={playlist.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8, rotate: 2 }}
                className="group p-6 rounded-3xl coffee-stain cursor-pointer"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '3px solid #C9A66B',
                  boxShadow: '0 8px 25px rgba(139, 111, 71, 0.15)'
                }}
                onClick={() => setSelectedPlaylist(playlist.id)}
              >
                {/* Vinyl Record Visual */}
                <motion.div
                  animate={selectedPlaylist === playlist.id ? { rotate: 360 } : {}}
                  transition={{ duration: 2, repeat: selectedPlaylist === playlist.id ? Infinity : 0, ease: "linear" }}
                  className={`w-full h-56 rounded-full mb-5 flex items-center justify-center relative`}
                  style={{
                    background: `radial-gradient(circle, ${getVinylColor(playlist.mood)} 0%, ${getVinylColor(playlist.mood)} 30%, #1a1a1a 30%, #1a1a1a 35%, ${getVinylColor(playlist.mood)} 35%, ${getVinylColor(playlist.mood)} 100%)`,
                    boxShadow: 'inset 0 0 30px rgba(0,0,0,0.3), 0 8px 20px rgba(0,0,0,0.2)'
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center">
                    <Music className="w-8 h-8" style={{ color: '#8B6F47' }} />
                  </div>
                </motion.div>

                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold font-handwritten mb-2" style={{ color: '#4A3F35' }}>
                      {playlist.name}
                    </h3>
                    <p className="text-lg font-handwritten mb-3" style={{ color: '#C9A66B' }}>
                      {playlist.description}
                    </p>
                    
                    {/* Real Spotify Data */}
                    {playlistsData[playlist.id] && !playlistsData[playlist.id].loading ? (
                      <div className="flex items-center gap-4 text-sm font-handwritten mt-2">
                        <div className="flex items-center gap-1" style={{ color: '#8B6F47' }}>
                          <Music className="w-4 h-4" />
                          <span>{playlistsData[playlist.id].trackCount} tracks</span>
                        </div>
                        <div className="flex items-center gap-1" style={{ color: '#8B6F47' }}>
                          <Clock className="w-4 h-4" />
                          <span>{playlistsData[playlist.id].totalDuration}</span>
                        </div>
                      </div>
                    ) : isLoadingData ? (
                      <div className="text-sm font-handwritten" style={{ color: '#C9A66B' }}>
                        <span className="animate-pulse">Loading playlist data... ☕</span>
                      </div>
                    ) : null}
                  </div>
                  
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavoritePlaylist(playlist.id);
                    }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 rounded-full transition-colors"
                    style={{
                      backgroundColor: favoritePlaylists.includes(playlist.id) ? '#FFD6BA' : '#FFF8E7'
                    }}
                  >
                    <Heart
                      className={`w-6 h-6 ${
                        favoritePlaylists.includes(playlist.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </motion.button>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
                      {playlist.genre}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                      {getMoodEmoji(playlist.mood)} {playlist.mood}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{playlist.duration}</span>
                </div>

                <motion.a
                  href={playlist.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 flex items-center justify-center gap-3 w-full px-6 py-3 rounded-2xl font-handwritten text-lg font-bold transition-colors"
                  style={{
                    backgroundColor: '#A8C69F',
                    color: '#4A3F35',
                    border: '2px solid rgba(139, 111, 71, 0.2)'
                  }}
                >
                  <span className="text-2xl">🎵</span>
                  Listen on Spotify
                </motion.a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Embedded Player Modal */}
        <AnimatePresence>
          {selectedPlaylist && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPlaylist(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="rounded-3xl p-8 max-w-3xl w-full coffee-stain"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '4px solid #C9A66B',
                  boxShadow: '0 20px 50px rgba(139, 111, 71, 0.3)'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-4xl font-bold font-handwritten flex items-center gap-3" style={{ color: '#8B6F47' }}>
                    <span className="text-5xl">🎵</span>
                    {focusPlaylists.find((p) => p.id === selectedPlaylist)?.name}
                  </h2>
                  <motion.button
                    onClick={() => setSelectedPlaylist(null)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-5xl hover:opacity-70 transition-opacity"
                    style={{ color: '#8B6F47' }}
                  >
                    ×
                  </motion.button>
                </div>
                <iframe
                  src={focusPlaylists.find((p) => p.id === selectedPlaylist)?.embedUrl}
                  width="100%"
                  height="380"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-3xl"
                  style={{ border: '2px solid #FFD6BA' }}
                />
                
                {/* Helpful note */}
                <div className="mt-4 p-4 rounded-2xl" style={{ backgroundColor: '#FFF8E7', border: '2px solid #FFD6BA' }}>
                  <p className="text-sm font-handwritten text-center" style={{ color: '#8B6F47' }}>
                    🎧 <strong>Pro Tip:</strong> Keep this playing in the background while you study with the Pomodoro timer! 
                    Music + Focus Timer = Perfect Study Session ☕✨
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function getGradient(mood: string): string {
  const gradients: Record<string, string> = {
    Calm: 'from-blue-400 to-cyan-300',
    Energetic: 'from-orange-400 to-pink-500',
    Peaceful: 'from-green-400 to-emerald-300',
    Chill: 'from-purple-400 to-indigo-400',
    Focused: 'from-indigo-500 to-purple-500',
    Smooth: 'from-amber-400 to-orange-400',
  };
  return gradients[mood] || 'from-slate-400 to-slate-500';
}

function getMoodEmoji(mood: string): string {
  const emojis: Record<string, string> = {
    Calm: '😌',
    Energetic: '⚡',
    Peaceful: '🌿',
    Chill: '😎',
    Focused: '🎯',
    Smooth: '🎷',
  };
  return emojis[mood] || '🎵';
}
