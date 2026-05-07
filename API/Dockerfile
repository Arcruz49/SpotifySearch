FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY SpotifyAppAPI.csproj .
RUN dotnet restore SpotifyAppAPI.csproj
COPY . .
RUN dotnet publish SpotifyAppAPI.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "SpotifyAppAPI.dll"]
