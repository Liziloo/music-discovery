/**
 * Read all tracks from a Spotify playlist.
 *
 * Returns normalized track objects:
 * {
 *   trackId: string,
 *   artistIds: string[],
 *   addedAt: string (ISO)
 * }
 *
 * Caller is responsible for:
 * - providing a valid OAuth access token
 * - refreshing token if needed
 */

const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

export async function readAcceptedPlaylist({ playlistId, accessToken }) {
  if (!playlistId) {
    throw new Error("playlistId is required");
  }
  if (!accessToken) {
    throw new Error("accessToken is required");
  }

  const headers = {
    Authorization: `Bearer ${accessToken}`,
  };

  let url = `${SPOTIFY_API_BASE}/playlists/${playlistId}/tracks?limit=100`;
  const tracks = [];

  while (url) {
    const res = await fetch(url, { headers });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Spotify API error (${res.status}): ${text}`);
    }

    const data = await res.json();

    for (const item of data.items ?? []) {
      const track = item.track;
      if (!track || !track.id) continue;

      tracks.push({
        trackId: track.id,
        artistIds: (track.artists ?? []).map((a) => a.id),
        addedAt: item.added_at ?? null,
      });
    }

    url = data.next;
  }

  return tracks;
}
