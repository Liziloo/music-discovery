import fs from "fs/promises";
import path from "path";

const STATE_PATH = path.resolve("data/state.json");

export async function saveState(state) {
  await fs.writeFile(STATE_PATH, JSON.stringify(state, null, 2), "utf-8");
}
