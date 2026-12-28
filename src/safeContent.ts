import DOMPurify from "dompurify";

/** Strips scripts and event handlers from editor HTML before it is shown. */
export const cleanHtml = (html?: string) => ({ __html: DOMPurify.sanitize(html ?? "") });

/** Returns the link only when it is a normal web address. */
export const safeLink = (value?: string): string | undefined => {
  try {
    const url = new URL(value ?? "");
    return ["http:", "https:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
};

/** Case-insensitive search that copes with missing values. */
export const matches = (value: string | undefined | null, term: string) =>
  (value ?? "").toLowerCase().includes(term.toLowerCase());
