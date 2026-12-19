import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Standing directive for every site: a discreet help bubble, bottom right.
const bubble = readFileSync(new URL("../support-bubble.tsx", import.meta.url), "utf8");
const root = readFileSync(new URL("../../../routes/__root.tsx", import.meta.url), "utf8");

describe("Pi Pita help bubble", () => {
  it("is mounted once at the app root, on Pi Pita's domain", () => {
    expect(root).toContain('import { SupportBubble } from "../components/support/support-bubble";');
    expect(root.match(/<SupportBubble \/>/g)).toHaveLength(1);
    expect(root).toContain('(brandId ?? "pipita") === "pipita" && <SupportBubble />');
  });

  it("is a discreet bottom-right link to the help centre, labelled in EN/FR/ES", () => {
    expect(bubble).toContain('to="/support"');
    expect(bubble).toMatch(/className="fixed right-4 /);
    expect(bubble).toContain("calc(6.5rem + env(safe-area-inset-bottom))");
    expect(bubble).toContain('t("Help and support", "Aide et soutien", "Ayuda y soporte")');
  });
});
