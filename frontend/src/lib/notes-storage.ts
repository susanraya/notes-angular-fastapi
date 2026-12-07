/**
 * Client-side browser storage for notes (AC-013, AC-014). This is the only module in the
 * app that touches `window.localStorage` for notes: it loads whatever was saved on a
 * previous visit to this browser, and writes every change back to it. No note content is
 * ever sent over the network or read from a server (NFR-003, NFR-006).
 */

/** A note kept in this browser's own storage. No server copy, no sync. */
export interface StoredNote {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

const STORAGE_KEY = "notes-app:notes";

/**
 * Reads the notes last written to this browser's local storage (AC-013). Returns an
 * empty list the first time the app runs here, or if the stored value is missing,
 * unreadable or not the shape this app writes.
 */
export function loadNotes(): StoredNote[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredNote[]) : [];
  } catch {
    return [];
  }
}

/**
 * Writes the given notes to this browser's local storage and nowhere else (AC-014): no
 * network call is made. Returns whether the write succeeded, so callers can tell a user
 * when the browser refused it (private mode, quota exceeded).
 */
export function saveNotes(notes: StoredNote[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}
