'use client';

import Link from 'next/link';
import { SpotifyAlbum } from '@/lib/api';

const albumTypeLabel: Record<string, string> = {
  album: 'Álbum',
  single: 'Single',
  compilation: 'Compilação',
};

export function AlbumCard({ album }: { album: SpotifyAlbum }) {
  const image = album.images[0]?.url;
  const artists = album.artists.map((a) => a.name).join(', ');
  const year = album.release_date.split('-')[0];

  return (
    <Link
      href={`/album/${album.id}`}
      onClick={() => sessionStorage.setItem(`album_${album.id}`, JSON.stringify(album))}
      className="group flex flex-col gap-3 p-4 rounded-xl bg-[#161616] hover:bg-[#1c1c1c] transition-all duration-200"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-lg">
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
        <p className="text-[#a7a7a7] text-xs mt-0.5 truncate">{artists}</p>
        <p className="text-[#6a6a6a] text-xs mt-0.5">
          {year} · {albumTypeLabel[album.album_type] ?? album.album_type}
        </p>
      </div>
    </Link>
  );
}
