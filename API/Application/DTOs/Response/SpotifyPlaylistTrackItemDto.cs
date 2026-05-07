namespace SpotifyAppAPI.Application.DTOs;

public class SpotifyPlaylistTrackItemDto
{
    public string AddedAt { get; set; } = string.Empty;
    public SpotifyTrackDto? Track { get; set; }
}