namespace SpotifyAppAPI.Application.DTOs;

public class SpotifyPaginatedDto<T>
{
    public int Total { get; set; }
    public int Limit { get; set; }
    public int Offset { get; set; }
    public string? Next { get; set; }
    public string? Previous { get; set; }
    public List<T> Items { get; set; } = [];
}