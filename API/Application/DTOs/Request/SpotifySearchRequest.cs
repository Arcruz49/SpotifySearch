namespace SpotifyAppAPI.Application.DTOs;
public class SpotifySearchRequest
{
    public string Query {get; set;} = "";
    public string Types {get; set;} = "track,artist,album";
    public int Limit = 10;
}