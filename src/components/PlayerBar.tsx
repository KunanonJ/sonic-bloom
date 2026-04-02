import { usePlayerStore } from '@/lib/store';
import { formatDuration } from '@/lib/format';
import { Play, Pause, SkipBack, SkipForward, Repeat, Repeat1, Shuffle, Volume2, VolumeX, Maximize2, ListMusic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function PlayerBar() {
  const {
    currentTrack, isPlaying, progress, volume, isMuted, repeat, shuffle,
    togglePlay, next, previous, seek, setVolume, toggleMute, toggleRepeat, toggleShuffle,
    setFullscreenPlayer,
  } = usePlayerStore();

  if (!currentTrack) return null;

  const currentTime = Math.floor(progress * currentTrack.duration);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[var(--player-height)] surface-2 border-t border-border z-50 flex items-center px-4 gap-4">
      {/* Track info */}
      <div className="flex items-center gap-3 w-[280px] min-w-0">
        <button onClick={() => setFullscreenPlayer(true)} className="relative group flex-shrink-0">
          <img src={currentTrack.artwork} alt="" className="w-12 h-12 rounded-md object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex items-center justify-center">
            <Maximize2 className="w-4 h-4 text-foreground" />
          </div>
        </button>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate text-foreground">{currentTrack.title}</p>
          <Link to={`/app/artist/${currentTrack.artistId}`} className="text-xs text-muted-foreground hover:text-foreground transition-colors truncate block">
            {currentTrack.artist}
          </Link>
        </div>
      </div>

      {/* Playback controls */}
      <div className="flex-1 flex flex-col items-center gap-1 max-w-[600px]">
        <div className="flex items-center gap-3">
          <button onClick={toggleShuffle} className={`p-1.5 rounded-full transition-colors ${shuffle ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
            <Shuffle className="w-4 h-4" />
          </button>
          <button onClick={previous} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <SkipBack className="w-4 h-4" />
          </button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            className="w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </motion.button>
          <button onClick={next} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <SkipForward className="w-4 h-4" />
          </button>
          <button onClick={toggleRepeat} className={`p-1.5 rounded-full transition-colors ${repeat !== 'off' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
            {repeat === 'one' ? <Repeat1 className="w-4 h-4" /> : <Repeat className="w-4 h-4" />}
          </button>
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-[10px] text-muted-foreground font-mono w-10 text-right">{formatDuration(currentTime)}</span>
          <div className="flex-1 h-1 bg-muted rounded-full cursor-pointer group relative" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            seek((e.clientX - rect.left) / rect.width);
          }}>
            <div className="h-full bg-foreground rounded-full relative" style={{ width: `${progress * 100}%` }}>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md" />
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono w-10">{formatDuration(currentTrack.duration)}</span>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3 w-[200px] justify-end">
        <Link to="/app/queue" className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
          <ListMusic className="w-4 h-4" />
        </Link>
        <div className="flex items-center gap-1.5">
          <button onClick={toggleMute} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <div className="w-20 h-1 bg-muted rounded-full cursor-pointer" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setVolume((e.clientX - rect.left) / rect.width);
          }}>
            <div className="h-full bg-foreground rounded-full" style={{ width: `${(isMuted ? 0 : volume) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
