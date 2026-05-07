import Link from 'next/link';
import { SpotifyArtist } from '@/lib/api';

function formatFollowers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.floor(n / 1_000)}K`;
  return String(n);
}

export function ArtistCard({ artist }: { artist: SpotifyArtist }) {
  const image = artist.images[0]?.url;

  return (
    <Link
      href={`/artist/${artist.id}`}
      className="group flex flex-col gap-3 p-4 rounded-xl bg-[#161616] hover:bg-[#1c1c1c] transition-all duration-200"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-full shadow-lg">
        {image ? (
          <img
            src={image}
            alt={artist.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-[#242424] flex items-center justify-center">
            <svg className="w-10 h-10 text-[#6a6a6a]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        )}
      </div>
      <div>
        <p className="text-white font-semibold truncate text-sm">{artist.name}</p>
        <p className="text-[#a7a7a7] text-xs mt-0.5">{formatFollowers(artist.followers.total)} seguidores</p>
        <p className="text-[#6a6a6a] text-xs mt-0.5">Artista</p>
      </div>
    </Link>
  );
}
