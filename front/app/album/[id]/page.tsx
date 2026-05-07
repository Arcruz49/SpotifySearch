'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getAlbumTracks, SpotifyAlbum, SpotifyTrack } from '@/lib/api';
import { SimpleTrackRow } from '@/components/SimpleTrackRow';

const albumTypeLabel: Record<string, string> = {
  album: 'Álbum',
  single: 'Single',
  compilation: 'Compilação',
};

export default function AlbumPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [meta, setMeta] = useState<SpotifyAlbum | null>(null);
  const [tracks, setTracks] = useState<SpotifyTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const cached = sessionStorage.getItem(`album_${id}`);
    if (cached) setMeta(JSON.parse(cached));

    getAlbumTracks(id)
      .then((data) => setTracks(data.items))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  const heroImage = meta?.images[0]?.url;
  const artists = meta?.artists.map((a) => a.name).join(', ');
  const year = meta?.release_date.split('-')[0];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <div className="relative">
        {heroImage && (
          <div className="absolute inset-0 h-72 overflow-hidden">
            <img src={heroImage} alt={meta?.name} className="w-full h-full object-cover blur-2xl scale-110 opacity-30" />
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
            {heroImage ? (
              <img
                src={heroImage}
                alt={meta?.name}
                className="w-40 h-40 sm:w-52 sm:h-52 rounded-xl object-cover shadow-2xl flex-shrink-0"
              />
            ) : (
              <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-xl bg-[#242424] flex-shrink-0" />
            )}
            <div className="min-w-0">
              {meta && (
                <p className="text-[#a7a7a7] text-xs font-semibold uppercase tracking-wider mb-2">
                  {albumTypeLabel[meta.album_type] ?? meta.album_type}
                </p>
              )}
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-3">
                {meta?.name ?? 'Álbum'}
              </h1>
              <p className="text-[#a7a7a7] text-sm">
                {artists && <span className="text-white font-medium">{artists}</span>}
                {year && <span> · {year}</span>}
                {meta && <span> · {meta.total_tracks} faixas</span>}
              </p>
              {meta && (
                <a
                  href={meta.external_urls.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2 rounded-full bg-[#1DB954] text-black font-bold text-sm hover:bg-[#1ed760] active:scale-95 transition-all"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                  Abrir no Spotify
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="border-b border-white/5" />
      </div>

      {/* Tracks */}
      <div className="max-w-5xl mx-auto px-4 py-6 pb-16">
        {loading && (
          <div className="flex justify-center py-12">
            <div className="w-7 h-7 border-2 border-[#1DB954] border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {error && <p className="text-red-400 text-sm text-center py-8">Erro ao carregar faixas.</p>}
        {!loading && !error && tracks.length === 0 && (
          <p className="text-[#a7a7a7] text-center py-8">Nenhuma faixa encontrada.</p>
        )}
        {tracks.map((track, i) => (
          <SimpleTrackRow key={track.id} track={track} index={i} />
        ))}
      </div>
    </div>
  );
}
