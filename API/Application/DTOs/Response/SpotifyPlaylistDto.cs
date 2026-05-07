namespace SpotifyAppAPI.Application.DTOs;

public class SpotifyPlaylistDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public List<SpotifyImageDto> Images { get; set; } = [];
    public SpotifyExternalUrlsDto ExternalUrls { get; set; } = new();
    public SpotifyPlaylistTracksDto Tracks { get; set; } = new();
}