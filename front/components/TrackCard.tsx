import { SpotifyTrack } from '@/lib/api';

function formatDuration(ms: number): string {
  const min = Math.floor(ms / 60000);
  const sec = Math.floor((ms % 60000) / 1000);
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

export function TrackCard({ track, index }: { track: SpotifyTrack; index: number }) {
  const image = track.album.images.at(-1)?.url;
  const artists = track.artists.map((a) => a.name).join(', ');

  return (
    <a
      href={track.external_urls.spotify}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-[#1c1c1c] transition-colors"
    >
      <span className="text-[#6a6a6a] text-sm w-4 text-right flex-shrink-0 group-hover:hidden tabular-nums">
        {index + 1}
      </span>
      <svg className="hidden group-hover:block w-4 h-4 text-white flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z" />
      </svg>
      {image ? (
        <img src={image} alt={track.album.name} className="w-10 h-10 rounded object-cover flex-shrink-0" />
      ) : (
        <div className="w-10 h-10 rounded bg-[#242424] flex-shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium truncate text-sm group-hover:text-[#1DB954] transition-colors">
          {track.name}
        </p>
        <p className="text-[#a7a7a7] text-xs truncate mt-0.5">
          {track.explicit && (
            <span className="inline-block bg-[#6a6a6a] text-black text-[9px] px-1 rounded mr-1 leading-4 align-middle">
              E
            </span>
          )}
          {artists}
        </p>
      </div>
      <p className="text-[#a7a7a7] text-xs hidden sm:block truncate max-w-[120px] flex-shrink-0">
        {track.album.name}
      </p>
      <span className="text-[#a7a7a7] text-sm flex-shrink-0 tabular-nums">{formatDuration(track.duration_ms)}</span>
    </a>
  );
}
