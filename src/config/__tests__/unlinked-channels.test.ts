import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { orderingChannels } from "@/config/external-presence";

// The pppmtl clone asserted (`!`) that DoorDash and Skip channels exist. Pi Pita does not
// link them until verified live, so any such assertion throws at load and breaks a page
// (it broke /support and /track). Missing channels must be handled, never asserted.
const SRC = fileURLToPath(new URL("../../", import.meta.url));

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "__tests__" ? [] : sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

const ASSERTED_LOOKUP = /orderingChannels\.find\(\s*\(\w+\)\s*=>[^\n]*?\)!/;

describe("marketplace channels Pi Pita does not link", () => {
  it("are really absent from the ordering channels today", () => {
    const linked = orderingChannels.map((c) => c.id);
    expect(linked).toContain("uber_eats");
    expect(linked).not.toContain("doordash");
    expect(linked).not.toContain("skip");
  });

  it("are never asserted to exist anywhere in the app", () => {
    const offenders = sourceFiles(SRC).flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .filter((line) => ASSERTED_LOOKUP.test(line) && !line.includes('"uber_eats"'))
        .map((line) => `${file.slice(SRC.length)}: ${line.trim()}`),
    );
    expect(offenders).toEqual([]);
  });
});
