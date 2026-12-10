import { downloadBlob } from "../../editor/utils/mermaid-export";

// Characters that are illegal in a file name on at least one supported OS,
// plus control characters (`\p{Cc}` is C0, DEL, and C1).
const INVALID_FILENAME_CHARS = /[<>:"/\\|?*\p{Cc}]/gu;

/**
 * The file name for a doc exported as Markdown: its title with path-illegal
 * and control characters replaced, trailing dots (which Windows drops) and
 * surrounding whitespace removed. Falls back to the localized `untitled`
 * label when nothing usable remains.
 */
export function docMarkdownFilename(title: string, untitled: string): string {
  const cleaned = title
    .replace(INVALID_FILENAME_CHARS, "_")
    .trim()
    .replace(/\.+$/, "")
    .trim();
  return `${cleaned || untitled}.md`;
}

/** Save Markdown text as a local `.md` file through the browser download path. */
export function downloadDocMarkdown(content: string, filename: string): void {
  downloadBlob(
    new Blob([content], { type: "text/markdown;charset=utf-8" }),
    filename,
  );
}
