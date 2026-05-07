'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SearchBar } from '@/components/SearchBar';
import { TrackCard } from '@/components/TrackCard';
import { ArtistCard } from '@/components/ArtistCard';
import { AlbumCard } from '@/components/AlbumCard';
import { search, extractPlaylistId, SpotifySearchResult } from '@/lib/api';

type Tab = 'all' | 'tracks' | 'artists' | 'albums';

const tabs: { key: Tab; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'tracks', label: 'Músicas' },
  { key: 'artists', label: 'Artistas' },
  { key: 'albums', label: 'Álbuns' },
];

export default function Home() {
  const router = useRouter();
  const [results, setResults] = useState<SpotifySearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('all');
  const [query, setQuery] = useState('');
  const [playlistInput, setPlaylistInput] = useState('');
  const [playlistError, setPlaylistError] = useState(false);

  const handleSearch = async (q: string) => {
    setLoading(true);
    setError(null);
    setQuery(q);
    try {
      const data = await search(q);
      setResults(data);
      setTab('all');
    } catch {
      setError('Erro ao buscar. Verifique se o servidor está rodando.');
    } finally {
      setLoading(false);
    }
  };

  const handlePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractPlaylistId(playlistInput);
    if (!id) {
      setPlaylistError(true);
      return;
    }
    router.push(`/playlist/${id}`);
  };

  const showTracks = tab === 'all' || tab === 'tracks';
  const showArtists = tab === 'all' || tab === 'artists';
  const showAlbums = tab === 'all' || tab === 'albums';

  const hasResults =
    results &&
    (results.tracks?.items.length || results.artists?.items.length || results.albums?.items.length);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-3">
          <svg className="w-6 h-6 text-[#1DB954] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span className="font-bold text-base">SpotifySearch</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-16">
        {/* Hero */}
        {!results && (
          <div className="text-center pt-20 pb-10">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
              Descubra <span className="text-[#1DB954]">música</span>
            </h1>
            <p className="text-[#a7a7a7] text-lg mb-10">
              Pesquise músicas, artistas e álbuns do Spotify
            </p>
            <SearchBar onSearch={handleSearch} loading={loading} />

            {/* Playlist search */}
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-[#6a6a6a] text-sm">ou abra uma playlist</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>
              <form onSubmit={handlePlaylist} className="flex gap-2 max-w-lg mx-auto">
                <div className="relative flex-1">
                  <svg
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6a6a6a] pointer-events-none"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z" />
                  </svg>
                  <input
                    type="text"
                    value={playlistInput}
                    onChange={(e) => { setPlaylistInput(e.target.value); setPlaylistError(false); }}
                    placeholder="Link ou ID da playlist..."
                    className={`w-full pl-10 pr-4 py-3 rounded-full bg-[#1c1c1c] text-white placeholder-[#6a6a6a] outline-none text-sm transition-all ${
                      playlistError ? 'ring-2 ring-red-500/60' : 'focus:ring-2 focus:ring-[#1DB954]/60'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!playlistInput.trim()}
                  className="px-5 py-3 rounded-full border border-white/10 text-white text-sm font-semibold disabled:opacity-40 hover:border-white/30 hover:bg-white/5 transition-all"
                >
                  Abrir
                </button>
              </form>
              {playlistError && (
                <p className="text-red-400 text-xs mt-2">Link ou ID inválido.</p>
              )}
            </div>
          </div>
        )}

        {results && (
          <div className="pt-6">
            <div className="mb-6">
              <SearchBar onSearch={handleSearch} loading={loading} />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <p className="text-[#a7a7a7] text-sm">
                Resultados para{' '}
                <span className="text-white font-semibold">"{query}"</span>
              </p>
              <div className="flex gap-1">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      tab === t.key
                        ? 'bg-white text-black'
                        : 'text-[#a7a7a7] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tracks */}
            {showTracks && !!results.tracks?.items.length && (
              <section className="mb-10">
                <h2 className="text-xl font-bold mb-2">Músicas</h2>
                <div className="flex flex-col">
                  {results.tracks.items.map((track, i) => (
                    <TrackCard key={track.id} track={track} index={i} />
                  ))}
                </div>
              </section>
            )}

            {/* Artists */}
            {showArtists && !!results.artists?.items.length && (
              <section className="mb-10">
                <h2 className="text-xl font-bold mb-4">Artistas</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {results.artists.items.map((artist) => (
                    <ArtistCard key={artist.id} artist={artist} />
                  ))}
                </div>
              </section>
            )}

            {/* Albums */}
            {showAlbums && !!results.albums?.items.length && (
              <section className="mb-10">
                <h2 className="text-xl font-bold mb-4">Álbuns</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {results.albums.items.map((album) => (
                    <AlbumCard key={album.id} album={album} />
                  ))}
                </div>
              </section>
            )}

            {!hasResults && (
              <div className="text-center py-20">
                <p className="text-[#a7a7a7]">Nenhum resultado encontrado para "{query}".</p>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="flex items-center gap-3 mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}
      </main>
    </div>
  );
}
