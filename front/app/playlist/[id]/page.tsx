'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getPlaylist, SpotifyPlaylist } from '@/lib/api';
import { SimpleTrackRow } from '@/components/SimpleTrackRow';

export default function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [playlist, setPlaylist] = useState<SpotifyPlaylist | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getPlaylist(id)
      .then(setPlaylist)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#1DB954] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !playlist) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
        <p className="text-[#a7a7a7]">Playlist não encontrada.</p>
        <button onClick={() => router.back()} className="text-[#1DB954] hover:underline text-sm">
          Voltar
        </button>
      </div>
    );
  }

  const image = playlist.images[0]?.url;
  const validTracks = playlist.tracks.items.filter((item) => item.track !== null);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <div className="relative">
        {image && (
          <div className="absolute inset-0 h-72 overflow-hidden">
            <img src={image} alt={playlist.name} className="w-full h-full object-cover blur-2xl scale-110 opacity-30" />
          </div>
        )}
        <div className="relative max-w-5xl mx-auto px-4 pt-8 pb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-sm font-medium mb-8"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6">
            {image ? (
              <img
                src={image}
                alt={playlist.name}
                className="w-40 h-40 sm:w-52 sm:h-52 rounded-xl object-cover shadow-2xl flex-shrink-0"
              />
            ) : (
              <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-xl bg-[#242424] flex items-center justify-center flex-shrink-0">
                <svg className="w-16 h-16 text-[#6a6a6a]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z" />
                </svg>
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[#a7a7a7] text-xs font-semibold uppercase tracking-wider mb-2">Playlist</p>
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-2">{playlist.name}</h1>
              {playlist.description && (
                <p className="text-[#a7a7a7] text-sm mb-3 line-clamp-2"
                   dangerouslySetInnerHTML={{ __html: playlist.description }} />
              )}
              <p className="text-[#a7a7a7] text-sm">
                {playlist.tracks.total} músicas
              </p>
              <a
                href={playlist.external_urls.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2 rounded-full bg-[#1DB954] text-black font-bold text-sm hover:bg-[#1ed760] active:scale-95 transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                Abrir no Spotify
              </a>
            </div>
          </div>
        </div>
        <div className="border-b border-white/5" />
      </div>

      {/* Tracks */}
      <div className="max-w-5xl mx-auto px-4 py-6 pb-16">
        {validTracks.length === 0 ? (
          <p className="text-[#a7a7a7] text-center py-8">Nenhuma faixa disponível.</p>
        ) : (
          validTracks.map((item, i) => (
            <SimpleTrackRow
              key={`${item.track!.id}-${i}`}
              track={item.track!}
              index={i}
              meta={new Date(item.added_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
            />
          ))
        )}
      </div>
    </div>
  );
}
