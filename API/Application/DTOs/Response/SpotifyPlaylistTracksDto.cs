namespace SpotifyAppAPI.Application.DTOs;

public class SpotifyPlaylistTracksDto
{
    public int Total { get; set; }
    public List<SpotifyPlaylistTrackItemDto> Items { get; set; } = [];
}