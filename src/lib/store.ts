import { create } from 'zustand';
import { PlaybackState, Track } from './types';
import { mockTracks } from './mock-data';

interface PlayerStore extends PlaybackState {
  play: (track?: Track) => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seek: (progress: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleRepeat: () => void;
  toggleShuffle: () => void;
  addToQueue: (track: Track) => void;
  playNext: (track: Track) => void;
  removeFromQueue: (index: number) => void;
  setQueue: (tracks: Track[], startIndex?: number) => void;
  isFullscreenPlayer: boolean;
  setFullscreenPlayer: (v: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentTrack: mockTracks[0],
  isPlaying: false,
  progress: 0.35,
  volume: 0.75,
  isMuted: false,
  repeat: 'off',
  shuffle: false,
  queue: mockTracks.slice(0, 10),
  queueIndex: 0,
  isFullscreenPlayer: false,
  isSearchOpen: false,

  play: (track) => {
    if (track) {
      const q = get().queue;
      const idx = q.findIndex(t => t.id === track.id);
      if (idx >= 0) {
        set({ currentTrack: track, isPlaying: true, queueIndex: idx, progress: 0 });
      } else {
        set({ currentTrack: track, isPlaying: true, queue: [track, ...q], queueIndex: 0, progress: 0 });
      }
    } else {
      set({ isPlaying: true });
    }
  },
  pause: () => set({ isPlaying: false }),
  togglePlay: () => set(s => ({ isPlaying: !s.isPlaying })),
  next: () => {
    const { queue, queueIndex } = get();
    const next = (queueIndex + 1) % queue.length;
    set({ queueIndex: next, currentTrack: queue[next], progress: 0 });
  },
  previous: () => {
    const { queue, queueIndex } = get();
    const prev = queueIndex === 0 ? queue.length - 1 : queueIndex - 1;
    set({ queueIndex: prev, currentTrack: queue[prev], progress: 0 });
  },
  seek: (progress) => set({ progress }),
  setVolume: (volume) => set({ volume, isMuted: volume === 0 }),
  toggleMute: () => set(s => ({ isMuted: !s.isMuted })),
  toggleRepeat: () => set(s => ({ repeat: s.repeat === 'off' ? 'all' : s.repeat === 'all' ? 'one' : 'off' })),
  toggleShuffle: () => set(s => ({ shuffle: !s.shuffle })),
  addToQueue: (track) => set(s => ({ queue: [...s.queue, track] })),
  playNext: (track) => set(s => ({ queue: [...s.queue.slice(0, s.queueIndex + 1), track, ...s.queue.slice(s.queueIndex + 1)] })),
  removeFromQueue: (index) => set(s => ({ queue: s.queue.filter((_, i) => i !== index) })),
  setQueue: (tracks, startIndex = 0) => set({ queue: tracks, queueIndex: startIndex, currentTrack: tracks[startIndex], progress: 0, isPlaying: true }),
  setFullscreenPlayer: (v) => set({ isFullscreenPlayer: v }),
  setSearchOpen: (v) => set({ isSearchOpen: v }),
}));
