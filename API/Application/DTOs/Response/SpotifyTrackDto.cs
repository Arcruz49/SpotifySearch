namespace SpotifyAppAPI.Application.DTOs;

public class SpotifyTrackDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public int DurationMs { get; set; }
    public int Popularity { get; set; }
    public bool Explicit { get; set; }
    public string? PreviewUrl { get; set; }
    public SpotifyExternalUrlsDto ExternalUrls { get; set; } = new();
    public List<SpotifyArtistSimplifiedDto> Artists { get; set; } = [];
    public SpotifyAlbumSimplifiedDto Album { get; set; } = new();
}