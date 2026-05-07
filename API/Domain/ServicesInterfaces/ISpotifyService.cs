using SpotifyAppAPI.Application.DTOs;

namespace SpotifyAppAPI.Domain.ServicesInterfaces;

public interface ISpotifyService
{
    Task<string> GetAccessTokenAsync();
    Task<SpotifySearchResultDto> Search(SpotifySearchRequest searchRequest);
    Task<SpotifyArtistDto?> GetArtistAsync(string id);
    Task<SpotifyPaginatedDto<SpotifyAlbumDto>?> GetArtistAlbumsAsync(string id);
    Task<SpotifyPaginatedDto<SpotifyTrackDto>?> GetArtistAlbumsTracksAsync(string id);
    Task<SpotifyPlaylistDto?> GetPlaylistAsync(string id);
    Task<SpotifyPlaylistTrackItemDto?> GetPlaylistTrackAsync(string id);

}