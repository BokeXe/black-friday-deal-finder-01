// Hand-in program: copy the static site and screenshots to the output
// directory and write the dossier the judge reads. The output directory may
// be a mount point in the sandbox, so it is only created and filled, never
// deleted or recreated.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = new URL(".", import.meta.url).pathname;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function stageEntryFiles() {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(root, "app"), join(outputDir, "app"), { recursive: true });
  cpSync(join(root, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

stageEntryFiles();
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
