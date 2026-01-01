import { readAcceptedPlaylist } from "./musicAssistant/readAcceptedPlaylist.js";
import { selectSeeds } from "./discovery/selectSeeds.js";
import { saveState } from "./state/saveState.js";

const ONE_HOUR = 60 * 60 * 1000;

async function runProfileOnce(profileName, profileConfig, profileState) {
  const acceptedTracks = await readAcceptedPlaylist({
    playlistId: profileConfig.acceptedPlaylistId,
  });

  const seeds = selectSeeds({
    acceptedTracks,
    profileState,
    maxSeeds: 20, // invariant
  });

  profileState.lastRunAt = new Date().toISOString();
  profileState.stats.totalHarvested += seeds.length;

  console.log(
    `[${profileName}] accepted=${acceptedTracks.length} seeds=${seeds.length}`
  );
}

export function startScheduler(config, state) {
  async function tick() {
    for (const [profileName, profileConfig] of Object.entries(
      config.profiles
    )) {
      if (!profileConfig.enabled) continue;

      if (!state.profiles[profileName]) {
        state.profiles[profileName] = {
          lastRunAt: null,
          lastSeedTrackIds: [],
          stats: {
            totalHarvested: 0,
            totalPromoted: 0,
          },
        };
      }

      try {
        await runProfileOnce(
          profileName,
          profileConfig,
          state.profiles[profileName]
        );
      } catch (err) {
        console.error(`[${profileName}] scheduler error:`, err.message);
      }
    }

    saveState(state);
    setTimeout(tick, ONE_HOUR);
  }

  tick();
}
