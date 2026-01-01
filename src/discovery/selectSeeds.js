/**
 * Select a bounded set of seed tracks from accepted playlist.
 *
 * Inputs are plain data objects.
 * No Spotify / Last.fm assumptions here.
 */
export function selectSeeds({ acceptedTracks, profileState, maxSeeds }) {
  if (!Array.isArray(acceptedTracks) || acceptedTracks.length === 0) {
    return [];
  }

  // Track IDs used in the previous run
  const lastSeeds = new Set(profileState.lastSeedTrackIds ?? []);

  // Prefer tracks not used last run
  const freshCandidates = acceptedTracks.filter(
    (t) => !lastSeeds.has(t.trackId)
  );

  const pool = freshCandidates.length > 0 ? freshCandidates : acceptedTracks;

  // Shuffle (intentionally simple, replaceable later)
  const shuffled = [...pool].sort(() => Math.random() - 0.5);

  const selected = shuffled.slice(0, maxSeeds);

  // Persist for next run
  profileState.lastSeedTrackIds = selected.map((t) => t.trackId);

  return selected;
}
