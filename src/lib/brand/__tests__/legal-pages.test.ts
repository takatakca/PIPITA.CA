import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Static legal pages served from public/ (Loi 25 directive: FR/EN policy that
// names the privacy officer, Pierre Lévesque, and stays on the Pi Pita brand).
const read = (name: string) =>
  readFileSync(new URL(`../../../../public/${name}`, import.meta.url), "utf8");

const privacy = read("privacy.html");
const deletion = read("data-deletion.html");
const [privacyFr, privacyEn = ""] = privacy.split('<div lang="en">');

describe("Pi Pita legal pages (Loi 25)", () => {
  it("names the privacy officer in the French policy", () => {
    expect(privacyFr).toContain(
      "<h2>Responsable de la protection des renseignements personnels</h2>",
    );
    expect(privacyFr).toMatch(
      /responsable de la protection des renseignements personnels\s*:\s*Pierre Lévesque/,
    );
  });

  it("names the privacy officer in the English policy", () => {
    expect(privacyEn).toContain("<h2>Privacy officer</h2>");
    expect(privacyEn).toContain("Pierre Lévesque, privacy officer for Quadro Holdings Ltée");
  });

  it("keeps both legal pages on pipita.ca, never another brand's identity", () => {
    for (const page of [privacy, deletion]) {
      expect(page).toContain("pipita.ca");
      expect(page).not.toMatch(/\bBMBD\b|bin[\s-]+molle|bmbd\.ca/i);
    }
  });
});
