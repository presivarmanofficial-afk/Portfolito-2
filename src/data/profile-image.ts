import { readdirSync } from "node:fs";
import path from "node:path";

export function findProfileImage(): string | undefined {
  try {
    const files = readdirSync(path.join(process.cwd(), "public", "images"), { withFileTypes: true })
      .filter(entry => entry.isFile() && /\.(webp|jpe?g|png|avif)$/i.test(entry.name))
      .map(entry => entry.name)
      .sort((a, b) => a.localeCompare(b));
    const image = files.find(name => /^profile\./i.test(name)) ?? files[0];
    return image ? `/images/${encodeURIComponent(image)}` : undefined;
  } catch {
    return undefined;
  }
}
