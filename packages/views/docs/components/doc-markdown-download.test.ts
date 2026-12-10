// @vitest-environment node
import { describe, expect, it } from "vitest";
import { docMarkdownFilename } from "./doc-markdown-download";

describe("docMarkdownFilename", () => {
  it("uses the document title as the file name", () => {
    expect(docMarkdownFilename("Onboarding checklist", "Untitled")).toBe(
      "Onboarding checklist.md",
    );
  });

  it("falls back to the untitled label for an empty title", () => {
    expect(docMarkdownFilename("", "Untitled")).toBe("Untitled.md");
    expect(docMarkdownFilename("   ", "Untitled")).toBe("Untitled.md");
  });

  it("replaces characters that are illegal in a path", () => {
    expect(docMarkdownFilename('a<>:"/\\|?*b', "Untitled")).toBe("a_________b.md");
  });

  it("replaces control characters", () => {
    expect(docMarkdownFilename("a\u0000b\u001fc\u007fd", "Untitled")).toBe(
      "a_b_c_d.md",
    );
  });

  it("strips trailing dots", () => {
    expect(docMarkdownFilename("Report.", "Untitled")).toBe("Report.md");
    expect(docMarkdownFilename("Report...", "Untitled")).toBe("Report.md");
  });

  it("uses the untitled label when only illegal characters remain", () => {
    expect(docMarkdownFilename("...", "Untitled")).toBe("Untitled.md");
  });
});
