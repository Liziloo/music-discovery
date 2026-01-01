import { loadConfig } from "./config/loadConfig.js";
import { loadState } from "./state/loadState.js";
import { startHttpServer } from "./http.js";
import { startScheduler } from "./scheduler.js";

async function main() {
  try {
    const config = await loadConfig();
    const state = await loadState(config);

    startHttpServer(config, state);
    startScheduler(config, state);

    console.log("music-discovery service started");
  } catch (err) {
    console.error("Fatal startup error:", err);
    process.exit(1);
  }
}

main();
