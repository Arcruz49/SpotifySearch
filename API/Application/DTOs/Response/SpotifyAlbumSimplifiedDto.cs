namespace SpotifyAppAPI.Application.DTOs;

public class SpotifyAlbumSimplifiedDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string ReleaseDate { get; set; } = string.Empty;
    public List<SpotifyImageDto> Images { get; set; } = [];
}