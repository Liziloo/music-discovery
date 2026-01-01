/**
 * Select a bounded, artist-diverse set of seed tracks from accepted playlist.
 *
 * Enforces:
 * - one seed per artist per run
 * - preference for artists not used last run
 *
 * No external service assumptions.
 */
export function selectSeeds({ acceptedTracks, profileState, maxSeeds }) {
  if (!Array.isArray(acceptedTracks) || acceptedTracks.length === 0) {
    return [];
  }

  const lastArtistIds = new Set(profileState.lastSeedArtistIds ?? []);

  // Normalize artist id extraction (fail-closed)
  function getArtistId(track) {
    if (track.artistId) return track.artistId;
    if (Array.isArray(track.artists) && track.artists.length > 0) {
      return track.artists[0].artistId ?? track.artists[0].id ?? null;
    }
    return null;
  }

  // Build artist-bucketed map
  const byArtist = new Map();
  for (const t of acceptedTracks) {
    const artistId = getArtistId(t);
    if (!artistId) continue;

    if (!byArtist.has(artistId)) byArtist.set(artistId, []);
    byArtist.get(artistId).push(t);
  }

  if (byArtist.size === 0) return [];

  // Prefer artists not used last run
  const freshArtists = [];
  const fallbackArtists = [];

  for (const [artistId, tracks] of byArtist.entries()) {
    (lastArtistIds.has(artistId) ? fallbackArtists : freshArtists).push({
      artistId,
      tracks,
    });
  }

  const artistPool = freshArtists.length > 0 ? freshArtists : fallbackArtists;

  // Shuffle artists (simple, replaceable)
  const shuffledArtists = [...artistPool].sort(() => Math.random() - 0.5);

  const selected = [];
  for (const entry of shuffledArtists) {
    if (selected.length >= maxSeeds) break;

    // Pick one track for this artist (simple shuffle)
    const tracks = [...entry.tracks].sort(() => Math.random() - 0.5);
    selected.push(tracks[0]);
  }

  // Persist artist-level memory (additive, backward-compatible)
  profileState.lastSeedArtistIds = selected.map(getArtistId).filter(Boolean);
  profileState.lastSeedTrackIds = selected.map((t) => t.trackId);

  return selected;
}
