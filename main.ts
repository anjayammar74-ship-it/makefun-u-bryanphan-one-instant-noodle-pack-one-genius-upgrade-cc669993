// One Instant Noodle Pack, One Genius Upgrade — make.fun entry (program/v1, no network, deterministic).
// Writes a single sentence to /output/entry.txt (falls back to ./output/entry.txt
// only if /output is not writable, e.g. local testing outside the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Whisk one raw egg yolk with a dash of soy sauce, then pour the steaming broth over it until it turns silky, golden, and impossibly rich.";

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outDir();
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
