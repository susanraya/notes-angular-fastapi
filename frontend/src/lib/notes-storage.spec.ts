import { loadNotes, saveNotes, type StoredNote } from "@/lib/notes-storage";

const STORAGE_KEY = "notes-app:notes";

function makeNote(overrides: Partial<StoredNote> = {}): StoredNote {
  return {
    id: crypto.randomUUID(),
    title: "A note",
    content: "A note\nSome content",
    created_at: "2026-12-07",
    updated_at: "2026-12-07T09:00",
    ...overrides,
  };
}

describe("notes-storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("[AC-013] loads an empty list when nothing was ever stored in this browser", () => {
    expect(loadNotes()).toEqual([]);
  });

  it("[AC-013] loads notes previously written to this browser's local storage", () => {
    const note = makeNote({ title: "Reopened note" });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([note]));

    const loaded = loadNotes();

    expect(loaded).toEqual([note]);
  });

  it("[AC-013] loads an empty list when the stored value is not readable JSON", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not json");

    expect(loadNotes()).toEqual([]);
  });

  it("[AC-013] loads an empty list when the stored value is not a list of notes", () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ not: "a list" }));

    expect(loadNotes()).toEqual([]);
  });

  it("[AC-014] writes notes to client-side browser storage under this app's key", () => {
    const note = makeNote();

    const ok = saveNotes([note]);

    expect(ok).toBe(true);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    expect(raw).toBeTruthy();
    expect(JSON.parse(raw as string)).toEqual([note]);
  });

  it("[AC-014] a note saved and then loaded again reads back exactly as written", () => {
    const note = makeNote({ title: "Round trip" });

    saveNotes([note]);
    const loaded = loadNotes();

    expect(loaded).toEqual([note]);
  });

  it("[AC-006] a note removed before saving is no longer present when storage is loaded again", () => {
    const keep = makeNote({ id: crypto.randomUUID(), title: "Keep me" });
    const gone = makeNote({ id: crypto.randomUUID(), title: "Delete me" });
    saveNotes([keep, gone]);

    const remaining = loadNotes().filter((n) => n.id !== gone.id);
    saveNotes(remaining);

    const loaded = loadNotes();
    expect(loaded).toEqual([keep]);
    expect(loaded.find((n) => n.id === gone.id)).toBeUndefined();
  });

  it("[AC-014] reports failure instead of throwing when the browser refuses the write", () => {
    const spy = vi.spyOn(window.localStorage.__proto__, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });

    try {
      const ok = saveNotes([makeNote()]);
      expect(ok).toBe(false);
    } finally {
      spy.mockRestore();
    }
  });
});
