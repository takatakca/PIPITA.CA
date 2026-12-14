import { describe, expect, it } from "vitest";
import { orderingChannels } from "@/config/external-presence";
import { doorDashHelpUrl, skipHelpUrl, uberEatsHelpUrl } from "@/data/support";

const helpUrlOf = (id: string) => orderingChannels.find((c) => c.id === id)?.supportUrl;

describe("help centre data", () => {
  it("loads even though DoorDash and Skip are not linked, so /support can render", () => {
    expect(uberEatsHelpUrl).toBe("https://help.uber.com/ubereats");
    expect(doorDashHelpUrl).toBe(helpUrlOf("doordash"));
    expect(skipHelpUrl).toBe(helpUrlOf("skip"));
  });
});
