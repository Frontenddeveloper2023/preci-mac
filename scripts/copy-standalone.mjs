import { cpSync, existsSync, mkdirSync } from "fs";
import path from "path";

const root = process.cwd();
const standaloneDir = path.join(root, ".next", "standalone");

if (!existsSync(standaloneDir)) {
  console.log("[postbuild] No .next/standalone folder found; skipping copy.");
  process.exit(0);
}

const copies = [
  {
    src: path.join(root, ".next", "static"),
    dest: path.join(standaloneDir, ".next", "static"),
    label: ".next/static",
  },
  {
    src: path.join(root, "public"),
    dest: path.join(standaloneDir, "public"),
    label: "public",
  },
  {
    src: path.join(root, "uploads"),
    dest: path.join(standaloneDir, "uploads"),
    label: "uploads",
  },
  {
    src: path.join(root, ".env"),
    dest: path.join(standaloneDir, ".env"),
    label: ".env",
  },
];

for (const item of copies) {
  if (!existsSync(item.src)) {
    console.log(`[postbuild] Skipping ${item.label} (not found).`);
    continue;
  }

  mkdirSync(path.dirname(item.dest), { recursive: true });
  cpSync(item.src, item.dest, { recursive: true, force: true });
  console.log(`[postbuild] Copied ${item.label} -> .next/standalone/${item.label}`);
}

