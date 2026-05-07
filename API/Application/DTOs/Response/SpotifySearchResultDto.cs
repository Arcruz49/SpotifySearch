namespace SpotifyAppAPI.Application.DTOs;

public class SpotifySearchResultDto
{
    public SpotifyPaginatedDto<SpotifyTrackDto>? Tracks { get; set; }
    public SpotifyPaginatedDto<SpotifyArtistDto>? Artists { get; set; }
    public SpotifyPaginatedDto<SpotifyAlbumDto>? Albums { get; set; }
}