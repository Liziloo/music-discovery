/**
 * Read all tracks from a Music Assistant playlist.
 *
 * Normalized return shape (same as Spotify reader used):
 * {
 *   trackId: string,
 *   artistIds: string[],
 *   addedAt: string | null
 * }
 *
 * This module does NOT manage auth.
 */

const MA_API_URL = process.env.MA_API_URL; // e.g. http://ma-host:8095/api
const MA_TOKEN = process.env.MA_TOKEN;

export async function readAcceptedPlaylist({ playlistId }) {
  if (!MA_API_URL) {
    throw new Error("MA_API_URL env var is required");
  }
  if (!MA_TOKEN) {
    throw new Error("MA_TOKEN env var is required");
  }
  if (!playlistId) {
    throw new Error("playlistId is required");
  }

  const res = await fetch(MA_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${MA_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      command: "playlists/items",
      args: {
        playlist_id: playlistId,
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Music Assistant API error (${res.status}): ${text}`);
  }

  const items = await res.json();

  const tracks = [];

  for (const item of items ?? []) {
    const media = item.media_item;
    if (!media) continue;

    tracks.push({
      trackId: media.item_id ?? media.uri,
      artistIds: (media.artists ?? []).map((a) => a.item_id ?? a.uri),
      addedAt: item.added_at ?? null,
    });
  }

  return tracks;
}
