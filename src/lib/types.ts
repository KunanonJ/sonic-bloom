export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  duration: number; // seconds
  artwork: string;
  source: SourceType;
  genre: string;
  year: number;
  trackNumber: number;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  artwork: string;
  year: number;
  genre: string;
  trackCount: number;
  tracks: Track[];
  source: SourceType;
}

export interface Artist {
  id: string;
  name: string;
  artwork: string;
  genres: string[];
  albumCount: number;
  trackCount: number;
  monthlyListeners?: number;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  artwork: string;
  trackCount: number;
  duration: number;
  tracks: Track[];
  createdBy: string;
  isPublic: boolean;
}

export type SourceType = 'local' | 'plex' | 'spotify' | 'apple-music' | 'youtube' | 'jellyfin' | 'navidrome';

export type ConnectionStatus = 'connected' | 'not-connected' | 'expired' | 'syncing' | 'error';

export interface IntegrationSource {
  id: SourceType;
  name: string;
  icon: string;
  status: ConnectionStatus;
  trackCount?: number;
  lastSync?: string;
  color: string;
}

export interface PlaybackState {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number; // 0-1
  volume: number; // 0-1
  isMuted: boolean;
  repeat: 'off' | 'all' | 'one';
  shuffle: boolean;
  queue: Track[];
  queueIndex: number;
}

export interface ListeningStat {
  label: string;
  value: number;
  change?: number;
  unit?: string;
}

export interface SearchResult {
  tracks: Track[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
}
