namespace SpotifyAppAPI.Application.DTOs;

public class SpotifyArtistDto
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public int Popularity { get; set; }
    public List<string> Genres { get; set; } = [];
    public SpotifyFollowersDto Followers { get; set; } = new();
    public List<SpotifyImageDto> Images { get; set; } = [];
    public SpotifyExternalUrlsDto ExternalUrls { get; set; } = new();
}