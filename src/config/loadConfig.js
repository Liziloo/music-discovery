import fs from "fs/promises";
import path from "path";

const CONFIG_PATH = path.resolve("data/config.json");

export async function loadConfig() {
  let raw;
  try {
    raw = await fs.readFile(CONFIG_PATH, "utf-8");
  } catch {
    throw new Error(`Missing config file at ${CONFIG_PATH}`);
  }

  let config;
  try {
    config = JSON.parse(raw);
  } catch {
    throw new Error("config.json is not valid JSON");
  }

  if (!config.profiles || typeof config.profiles !== "object") {
    throw new Error("config.json must define a profiles object");
  }

  return {
    httpPort: config.httpPort ?? 3000,
    global: {
      evalPoolMax: config.global?.evalPoolMax ?? 120,
      seedSampleSize: config.global?.seedSampleSize ?? 10,
      seedDelayRuns: config.global?.seedDelayRuns ?? 1,
      minDaysBetweenRuns: config.global?.minDaysBetweenRuns ?? 7,
    },
    profiles: config.profiles,
  };
}
