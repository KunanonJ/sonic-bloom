import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "./pages/LandingPage";
import { AppLayout } from "./components/AppLayout";
import HomePage from "./pages/app/HomePage";
import SearchPage from "./pages/app/SearchPage";
import TracksPage from "./pages/app/TracksPage";
import AlbumsPage from "./pages/app/AlbumsPage";
import ArtistsPage from "./pages/app/ArtistsPage";
import PlaylistsPage from "./pages/app/PlaylistsPage";
import PlaylistDetailPage from "./pages/app/PlaylistDetailPage";
import AlbumDetailPage from "./pages/app/AlbumDetailPage";
import ArtistDetailPage from "./pages/app/ArtistDetailPage";
import QueuePage from "./pages/app/QueuePage";
import NowPlayingPage from "./pages/app/NowPlayingPage";
import SettingsPage, { SettingsIntegrations, SettingsAppearance } from "./pages/app/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="library/tracks" element={<TracksPage />} />
            <Route path="library/albums" element={<AlbumsPage />} />
            <Route path="library/artists" element={<ArtistsPage />} />
            <Route path="library/playlists" element={<PlaylistsPage />} />
            <Route path="playlist/:id" element={<PlaylistDetailPage />} />
            <Route path="album/:id" element={<AlbumDetailPage />} />
            <Route path="artist/:id" element={<ArtistDetailPage />} />
            <Route path="queue" element={<QueuePage />} />
            <Route path="now-playing" element={<NowPlayingPage />} />
            <Route path="settings" element={<SettingsPage />}>
              <Route path="integrations" element={<SettingsIntegrations />} />
              <Route path="appearance" element={<SettingsAppearance />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
