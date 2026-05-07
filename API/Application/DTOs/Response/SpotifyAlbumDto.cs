namespace SpotifyAppAPI.Application.DTOs;
public class SpotifyAlbumDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string AlbumType { get; set; } = string.Empty;
    public string ReleaseDate { get; set; } = string.Empty;
    public int TotalTracks { get; set; }
    public List<SpotifyImageDto> Images { get; set; } = [];
    public List<SpotifyArtistSimplifiedDto> Artists { get; set; } = [];
    public SpotifyExternalUrlsDto ExternalUrls { get; set; } = new();
}