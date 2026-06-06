import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { type Memory } from "@/lib/echo-data";

const dataDir = join(process.cwd(), ".data");
const historyPath = join(dataDir, "echoframe-history.json");

export async function readMemoryHistory() {
  try {
    const content = await readFile(historyPath, "utf-8");
    const memories = JSON.parse(content) as Memory[];

    return Array.isArray(memories) ? memories : [];
  } catch {
    return [];
  }
}

export async function saveMemoryToHistory(memory: Memory) {
  const memories = await readMemoryHistory();
  const nextMemories = [
    memory,
    ...memories.filter((item) => item.id !== memory.id),
  ].slice(0, 80);

  await mkdir(dataDir, { recursive: true });
  await writeFile(historyPath, JSON.stringify(nextMemories, null, 2));

  return nextMemories;
}
