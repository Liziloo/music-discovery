import { selectSeeds } from "./discovery/selectSeeds.js";

const ONE_HOUR = 60 * 60 * 1000;

export function startScheduler(config, state) {
  async function tick() {
    for (const [profileName, profileConfig] of Object.entries(
      config.profiles
    )) {
      if (!profileConfig.enabled) continue;

      if (!state.profiles[profileName]) {
        state.profiles[profileName] = {
          lastRunAt: null,
          stats: {
            totalHarvested: 0,
            totalPromoted: 0,
          },
        };
      }

      // Placeholder: real discovery runner will go here
      // console.log(`Scheduler tick for profile ${profileName}`);
    }

    setTimeout(tick, ONE_HOUR);
  }

  tick();
}
