using Microsoft.AspNetCore.Mvc;
using SpotifyAppAPI.Application.DTOs;
using SpotifyAppAPI.Domain.ServicesInterfaces;

namespace SpotifyAppAPI.Controllers;

[ApiController]
[Route("accounts")]
public class SpotifyController : ControllerBase
{
    private readonly ISpotifyService _spotifyService;

    public SpotifyController(ISpotifyService spotifyService)
    {
        _spotifyService = spotifyService;
    }

    [HttpGet("search")]
    public async Task<IActionResult> Search([FromQuery] SpotifySearchRequest request)
    {
        var response = await _spotifyService.Search(request);
        return Ok(response);
    }

    [HttpGet("artists")]
    public async Task<IActionResult> GetArtist([FromQuery] string id)
    {
        var response = await _spotifyService.GetArtistAsync(id);
        return Ok(response);
    }

    [HttpGet("artists/albums")]
    public async Task<IActionResult> GetArtistAlbums([FromQuery] string id)
    {
        var response = await _spotifyService.GetArtistAlbumsAsync(id);
        return Ok(response);
    }

    [HttpGet("albums/tracks")]
    public async Task<IActionResult> GetAlbumTracks([FromQuery] string id)
    {
        var response = await _spotifyService.GetArtistAlbumsTracksAsync(id);
        return Ok(response);
    }

    [HttpGet("playlists")]
    public async Task<IActionResult> GetPlaylist([FromQuery] string id)
    {
        var response = await _spotifyService.GetPlaylistAsync(id);
        return Ok(response);
    }

    [HttpGet("playlists/tracks")]
    public async Task<IActionResult> GetPlaylistTracks([FromQuery] string id)
    {
        var response = await _spotifyService.GetPlaylistTrackAsync(id);
        return Ok(response);
    }
}
