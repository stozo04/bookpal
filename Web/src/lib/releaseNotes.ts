// Every version bump adds its entry at the top (AGENTS.md, "Versioning").

export type ChangeKind = "New" | "Improved" | "Fixed" | "Removed";
export type Change = { kind: ChangeKind; text: string };
export type Release = { version: string; date: string; changes: Change[] };

export const RELEASES: Release[] = [
  {
    version: "0.4.2",
    date: "2026-12-16",
    changes: [
      { kind: "Fixed", text: "Behind the scenes: updated the web framework the site runs on to its latest security release." },
    ],
  },
  {
    version: "0.4.1",
    date: "2026-12-14",
    changes: [
      { kind: "Fixed", text: "Behind the scenes: updated the safety filter that cleans book pages and AI drawings before they’re shown, closing a security gap." },
      { kind: "Fixed", text: "Behind the scenes: updated two other building blocks, including a security fix for the app’s live connections." },
    ],
  },
  {
    version: "0.4.0",
    date: "2026-11-23",
    changes: [
      { kind: "New", text: "What’s New: click or point at the version in the footer to see what changed in each release." },
    ],
  },
  {
    version: "0.3.1",
    date: "2026-11-23",
    changes: [
      { kind: "Fixed", text: "Your reading place, uploads, folders and book edits save again. Since mid-October they had been failing, so “Continue reading” stopped moving." },
      { kind: "Improved", text: "If the reader can’t save your place, a small note at the bottom says so instead of failing silently. It tries once more on its own." },
    ],
  },
  {
    // Everything up to the first tagged release.
    version: "0.3.0",
    date: "2026-11-23",
    changes: [
      { kind: "New", text: "Character portraits: ChatGPT draws a character from how the book describes them, and the picture is kept with the book." },
      { kind: "New", text: "The reader bar has a previous-chapter button next to next-chapter, and the library link says “Library”." },
      { kind: "Fixed", text: "Short EPUB chapters no longer leave a tall blank space below the text." },
      { kind: "New", text: "The version now shows in the footer." },
    ],
  },
];

const DISPLAY_DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function displayDate(isoDate: string): string {
  return DISPLAY_DATE.format(new Date(`${isoDate}T00:00:00Z`));
}
