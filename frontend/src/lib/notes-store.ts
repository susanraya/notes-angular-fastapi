import { Injectable, signal } from "@angular/core";

import { loadNotes, saveNotes, type StoredNote } from "@/lib/notes-storage";

export type { StoredNote };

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

/**
 * Notes live in this browser's own storage only: no server, no sync (AC-013, AC-014).
 * Every screen that reads or writes notes goes through this one signal-backed store, so
 * a note created or edited on one screen is immediately visible on another. The actual
 * reading from and writing to local storage is done by notes-storage.ts.
 */
@Injectable({ providedIn: "root" })
export class NotesStore {
  readonly notes = signal<StoredNote[]>(loadNotes());

  private persist(): void {
    saveNotes(this.notes());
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
