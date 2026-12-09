// One Instant Noodle Pack, One Genius Upgrade — make.fun entry, program/v1.
// The upgrade: temper a raw egg yolk with soy sauce into the steaming broth,
// so the broth turns silky, golden and restaurant-class. The program writes
// exactly one sentence to /output/entry.txt (or ./output/entry.txt when the
// sandbox path is not writable). No dependencies, no network, no randomness:
// every run writes the same 136 characters, no trailing newline.
//
// REVISION (submit-prep session, 9 Dec 2026): restructured so the entrypoint
// is built over two messages — the sentence is assembled from parts and the
// output-directory resolution lives in its own function.
import { mkdirSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const YOLK = "Whisk one raw egg yolk with a dash of soy sauce,";
const BROTH = "then pour the steaming broth over it until it turns";
const FINISH = "silky, golden, and impossibly rich.";

const SENTENCE = [YOLK, BROTH, FINISH].join(" ");

function resolveOutputDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const fallback = joinPath(process.cwd(), "output");
    mkdirSync(fallback, { recursive: true });
    return fallback;
  }
}

function main(): void {
  const outputDir = resolveOutputDir();
  writeFileSync(joinPath(outputDir, "entry.txt"), SENTENCE, "utf8");
}

main();
