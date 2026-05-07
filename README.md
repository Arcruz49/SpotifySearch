# SpotifyApp

Aplicação fullstack para busca e exploração de conteúdo do Spotify, composta por uma API em ASP.NET Core e um frontend em Next.js.

## Estrutura

```
SpotifyAppAPI/
├── API/      # ASP.NET Core .NET 10
├── front/    # Next.js 16 + Tailwind CSS
└── docker-compose.yml
```

## Funcionalidades

- Busca de músicas, artistas e álbuns
- Página de detalhes do artista com discografia
- Página de álbum com lista de faixas
- Busca e visualização de playlists por link ou ID

## Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose, **ou**
- [.NET 10 SDK](https://dotnet.microsoft.com/) e [Node.js 22+](https://nodejs.org/)
- Credenciais de uma aplicação no [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)

## Configuração

### 1. Variáveis de ambiente

Copie o arquivo de exemplo e preencha com suas credenciais do Spotify:

```bash
cp .env.example .env
```

```env
SPOTIFY_CLIENT_ID=seu_client_id
SPOTIFY_CLIENT_SECRET=seu_client_secret
```

### 2. appsettings (desenvolvimento local sem Docker)

```bash
cp API/appsettings.example.json API/appsettings.json
```

Edite `API/appsettings.json` e preencha `ClientId` e `ClientSecret`.

## Rodando com Docker

```bash
docker compose up --build
```

| Serviço  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:3000        |
| API      | http://localhost:5260        |
| Swagger  | http://localhost:5260/swagger |

## Rodando localmente

### API

```bash
cd API
dotnet run
```

### Frontend

```bash
cd front
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:3000` e se conecta à API em `http://localhost:5260` por padrão (configurável em `front/.env.local`).

## Endpoints da API

| Método | Rota                        | Descrição                        |
|--------|-----------------------------|----------------------------------|
| GET    | `/accounts/search`          | Busca músicas, artistas e álbuns |
| GET    | `/accounts/artists`         | Detalhes de um artista           |
| GET    | `/accounts/artists/albums`  | Discografia de um artista        |
| GET    | `/accounts/albums/tracks`   | Faixas de um álbum               |
| GET    | `/accounts/playlists`       | Detalhes de uma playlist         |
| GET    | `/accounts/playlists/tracks`| Faixas de uma playlist           |

Todos os endpoints aceitam `id` como query parameter. A documentação completa está disponível via Swagger em `/swagger`.

## Tecnologias

**API**
- ASP.NET Core .NET 10
- Swashbuckle (Swagger)

**Frontend**
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
