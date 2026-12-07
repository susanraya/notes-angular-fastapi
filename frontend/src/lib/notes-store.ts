import { Injectable, signal } from "@angular/core";

/** A note kept in this browser's own storage. No server copy, no sync. */
export interface StoredNote {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

const STORAGE_KEY = "notes-app:notes";

function pad(n: number): string {
  return n < 10 ? "0" + n : String(n);
}

function dateStr(d: Date): string {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function dateTimeStr(d: Date): string {
  return dateStr(d) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
}

function firstLine(text: string): string {
  const line = text
    .split("\n")
    .map((s) => s.trim())
    .find((s) => s.length > 0);
  return line ? line.slice(0, 70) : "Untitled note";
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "note-" + Date.now() + "-" + Math.random().toString(16).slice(2);
}

function loadInitial(): StoredNote[] {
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
 * Notes live in this browser's own storage only: no server, no sync. Every screen that
 * reads or writes notes goes through this one signal-backed store, so a note created or
 * edited on one screen is immediately visible on another.
 */
@Injectable({ providedIn: "root" })
export class NotesStore {
  readonly notes = signal<StoredNote[]>(loadInitial());

  private persist(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes()));
    } catch {
      // Storage unavailable (private mode, quota): the write just won't persist.
    }
  }

  /**
   * Saves a new note with the given text, timestamped now. Callers must never call this
   * with blank text: an empty note is discarded by the caller instead (AC-002).
   */
  add(content: string): StoredNote {
    const now = new Date();
    const note: StoredNote = {
      id: makeId(),
      title: firstLine(content),
      content,
      created_at: dateStr(now),
      updated_at: dateTimeStr(now),
    };
    this.notes.set([note, ...this.notes()]);
    this.persist();
    return note;
  }

  update(id: string, content: string): StoredNote | null {
    const now = new Date();
    let updated: StoredNote | null = null;
    this.notes.set(
      this.notes().map((n) => {
        if (n.id !== id) return n;
        updated = { ...n, title: firstLine(content), content, updated_at: dateTimeStr(now) };
        return updated;
      }),
    );
    this.persist();
    return updated;
  }

  remove(id: string): void {
    this.notes.set(this.notes().filter((n) => n.id !== id));
    this.persist();
  }
}
