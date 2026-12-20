export const SPOTIFY_URL = "https://open.spotify.com/show/4Yu7OTX95y3IZPQ23nTSKJ";
export const APPLE_PODCASTS_URL = "https://podcasts.apple.com/es/podcast/el-diario-del-poder-podcast/id1896816112";
export const IVOOX_URL: string | null = null; // pendiente: al rellenarlo debe aparecer solo en enlaces, schema y textos
export const PODCAST_PLATFORM_URLS = [SPOTIFY_URL, APPLE_PODCASTS_URL, ...(IVOOX_URL ? [IVOOX_URL] : [])];
export const AUDIO_PLATFORMS_ES = IVOOX_URL ? "Spotify, Apple Podcasts, iVoox" : "Spotify, Apple Podcasts";
