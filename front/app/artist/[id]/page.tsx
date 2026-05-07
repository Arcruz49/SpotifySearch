'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getArtist, getArtistAlbums, SpotifyArtist, SpotifyAlbum } from '@/lib/api';

const albumTypeLabel: Record<string, string> = {
  album: 'Álbum',
  single: 'Single',
  compilation: 'Compilação',
};

export default function ArtistPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [artist, setArtist] = useState<SpotifyArtist | null>(null);
  const [albums, setAlbums] = useState<SpotifyAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([getArtist(id), getArtistAlbums(id)])
      .then(([a, al]) => {
        setArtist(a);
        setAlbums(al.items);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  const cacheAlbum = (album: SpotifyAlbum) => {
    sessionStorage.setItem(`album_${album.id}`, JSON.stringify(album));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#1DB954] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !artist) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
        <p className="text-[#a7a7a7]">Artista não encontrado.</p>
        <button onClick={() => router.back()} className="text-[#1DB954] hover:underline text-sm">
          Voltar
        </button>
      </div>
    );
  }

  const heroImage = artist.images[0]?.url;
  const thumbImage = artist.images.at(-1)?.url ?? heroImage;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        {heroImage && (
          <img src={heroImage} alt={artist.name} className="w-full h-full object-cover object-top" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-[#0a0a0a]" />
        <button
          onClick={() => router.back()}
          className="absolute top-5 left-5 flex items-center gap-1.5 text-white/80 hover:text-white transition-colors text-sm font-medium bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-20 relative z-10 pb-16">
        {/* Artist header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 mb-8">
          {thumbImage && (
            <img
              src={thumbImage}
              alt={artist.name}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover ring-4 ring-[#0a0a0a] shadow-2xl flex-shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="text-[#1DB954] text-xs font-bold uppercase tracking-widest mb-1">Artista</p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-none mb-2 truncate">{artist.name}</h1>
            <p className="text-[#a7a7a7] text-sm">
              {artist.followers.total.toLocaleString('pt-BR')} seguidores
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-[#161616] rounded-xl p-4">
            <p className="text-[#6a6a6a] text-xs uppercase tracking-wider mb-1">Seguidores</p>
            <p className="text-white text-2xl font-bold">
              {artist.followers.total >= 1_000_000
                ? `${(artist.followers.total / 1_000_000).toFixed(1)}M`
                : `${Math.floor(artist.followers.total / 1_000)}K`}
            </p>
          </div>
          <div className="bg-[#161616] rounded-xl p-4">
            <p className="text-[#6a6a6a] text-xs uppercase tracking-wider mb-2">Popularidade</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-[#242424] rounded-full overflow-hidden">
                <div className="h-full bg-[#1DB954] rounded-full" style={{ width: `${artist.popularity}%` }} />
              </div>
              <span className="text-white text-sm font-semibold tabular-nums w-6 text-right">
                {artist.popularity}
              </span>
            </div>
          </div>
        </div>

        {/* Genres */}
        {artist.genres.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xs font-bold text-[#6a6a6a] uppercase tracking-widest mb-3">Gêneros</h2>
            <div className="flex flex-wrap gap-2">
              {artist.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1.5 rounded-full border border-white/10 text-white text-sm capitalize hover:border-[#1DB954]/50 transition-colors"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Discography */}
        {albums.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Discografia</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {albums.map((album) => {
                const image = album.images[0]?.url;
                const year = album.release_date.split('-')[0];
                return (
                  <Link
                    key={album.id}
                    href={`/album/${album.id}`}
                    onClick={() => cacheAlbum(album)}
                    className="group flex flex-col gap-3 p-4 rounded-xl bg-[#161616] hover:bg-[#1c1c1c] transition-all duration-200"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-lg shadow-md">
                      {image ? (
                        <img
                          src={image}
                          alt={album.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#242424]" />
                      )}
                    </div>
                    <div>
                      <p className="text-white font-semibold truncate text-sm">{album.name}</p>
                      <p className="text-[#6a6a6a] text-xs mt-0.5">
                        {year} · {albumTypeLabel[album.album_type] ?? album.album_type}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA */}
        <a
          href={artist.external_urls.spotify}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#1DB954] text-black font-bold hover:bg-[#1ed760] active:scale-95 transition-all"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          Abrir no Spotify
        </a>
      </div>
    </div>
  );
}
