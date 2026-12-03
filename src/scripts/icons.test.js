import { describe, expect, it } from "vitest";
import indexHtml from "../../index.html?raw";
import { initIcons } from "./icons";

describe("initIcons", () => {
  // Uses the real markup so an icon class that isn't registered (or a
  // different style prefix) fails here rather than rendering a wrong icon.
  it("turns every index.html icon into a Sharp Duotone Light SVG", async () => {
    const host = document.createElement("div");
    host.innerHTML = indexHtml;
    document.body.append(host);
    const placeholders = host.querySelectorAll("i[class*='fa-']").length;

    await initIcons();

    const svgs = host.querySelectorAll("svg[data-icon]:not(noscript *)");
    expect(placeholders).toBeGreaterThan(0);
    expect(host.querySelectorAll("i[class*='fa-']")).toHaveLength(0);
    expect(svgs).toHaveLength(placeholders);
    for (const svg of svgs) {
      expect(svg.getAttribute("data-prefix")).toBe("fasdl");
      expect(svg.hasAttribute("style")).toBe(false);
    }
    host.remove();
  });
});
