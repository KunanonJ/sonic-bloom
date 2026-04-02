import { Track } from '@/lib/types';
import { formatDuration } from '@/lib/format';
import { usePlayerStore } from '@/lib/store';
import { Play, Pause, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

interface TrackRowProps {
  track: Track;
  index: number;
  showAlbum?: boolean;
}

export function TrackRow({ track, index, showAlbum = true }: TrackRowProps) {
  const { currentTrack, isPlaying, play, pause } = usePlayerStore();
  const isActive = currentTrack?.id === track.id;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.02 }}
      className={`group flex items-center gap-4 px-4 py-2.5 rounded-lg transition-colors cursor-pointer ${isActive ? 'bg-primary/10' : 'hover:bg-secondary'}`}
      onDoubleClick={() => play(track)}
    >
      <div className="w-8 text-center flex-shrink-0">
        <span className={`text-sm font-mono group-hover:hidden ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
          {index + 1}
        </span>
        <button
          onClick={() => isActive && isPlaying ? pause() : play(track)}
          className="hidden group-hover:block"
        >
          {isActive && isPlaying ? <Pause className="w-4 h-4 text-primary mx-auto" /> : <Play className="w-4 h-4 text-foreground mx-auto" />}
        </button>
      </div>

      <img src={track.artwork} alt="" className="w-10 h-10 rounded object-cover flex-shrink-0" />

      <div className="flex-1 min-w-0">
        <p className={`text-sm truncate ${isActive ? 'text-primary font-medium' : 'text-foreground'}`}>{track.title}</p>
        <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
      </div>

      {showAlbum && (
        <p className="text-sm text-muted-foreground truncate w-[200px] hidden lg:block">{track.album}</p>
      )}

      <span className="text-sm text-muted-foreground font-mono w-12 text-right">{formatDuration(track.duration)}</span>

      <button className="p-1 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-all">
        <MoreHorizontal className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
