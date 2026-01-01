import fs from "fs/promises";
import path from "path";

const STATE_PATH = path.resolve("data/state.json");

export async function loadState(config) {
  try {
    const raw = await fs.readFile(STATE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return parsed;
  } catch {
    return {
      profiles: {},
    };
  }
}
