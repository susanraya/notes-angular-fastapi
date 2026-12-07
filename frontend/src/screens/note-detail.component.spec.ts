import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import Screen from "./note-detail.component";
import { NotesStore } from "@/lib/notes-store";

describe("Note screen", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("[AC-001] saves a new note with a created/edited timestamp when it is left, and it appears in the notes list", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("Existing note\nAlready saved");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.startNew();
    component.draft.set("Grocery list\nMilk, eggs, bread");
    await fixture.whenStable();

    // Leaving the note (the component is torn down) is what persists it.
    fixture.destroy();

    expect(store.notes().length).toBe(2);
    const saved = store.notes().find((n) => n.title === "Grocery list");
    expect(saved).toBeTruthy();
    expect(saved.content).toBe("Grocery list\nMilk, eggs, bread");
    expect(saved.created_at).toBeTruthy();
    expect(saved.updated_at).toBeTruthy();
  });

  it("[AC-002] discards a new note left with no text typed, so no empty note is persisted", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("Existing note\nAlready saved");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.startNew();
    // No text is ever typed into the new note.
    await fixture.whenStable();

    fixture.destroy();

    expect(store.notes().length).toBe(1);
    expect(store.notes()[0].title).toBe("Existing note");
  });

  it("[AC-002] does not persist a new note whose text is only whitespace", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.startNew();
    component.draft.set("   \n   ");
    await fixture.whenStable();

    fixture.destroy();

    expect(store.notes().length).toBe(0);
  });

  it("[AC-003] displays the full plain-text content of a note selected from the list", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("First note\nLine one of the first note");
    const second = store.add(
      "Second note\nLine two\nAnd a third line of plain text, read back in full",
    );

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.openNoteById(second.id);
    await fixture.whenStable();

    expect(component.draft()).toBe(
      "Second note\nLine two\nAnd a third line of plain text, read back in full",
    );

    const textarea: HTMLTextAreaElement = fixture.nativeElement.querySelector("#note-text");
    expect(textarea.value).toBe(
      "Second note\nLine two\nAnd a third line of plain text, read back in full",
    );
  });

  it("[AC-003] shows the newly opened note's full content after switching between saved notes", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    const first = store.add("First note\nAlpha content, line one\nAlpha content, line two");
    const second = store.add("Second note\nBeta content in full");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.openNoteById(second.id);
    await fixture.whenStable();
    expect(component.draft()).toBe("Second note\nBeta content in full");

    component.openNoteById(first.id);
    await fixture.whenStable();
    expect(component.draft()).toBe("First note\nAlpha content, line one\nAlpha content, line two");
  });

  it("[AC-004] updates the stored content and sets a new last-edited timestamp when an existing note is edited and saved", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(new Date("2026-12-01T09:00:00"));
      TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
      const store = TestBed.inject(NotesStore);
      const note = store.add("Shopping list\nMilk, eggs, bread");
      const createdEditedAt = note.updated_at;

      const fixture = TestBed.createComponent(Screen);
      fixture.detectChanges();
      await fixture.whenStable();

      const component = fixture.componentInstance;
      component.openNoteById(note.id);
      await fixture.whenStable();

      vi.setSystemTime(new Date("2026-12-07T15:30:00"));
      component.draft.set("Shopping list\nMilk, eggs, bread, butter");
      await fixture.whenStable();
      component.save();
      await fixture.whenStable();

      const saved = store.notes().find((n) => n.id === note.id);
      expect(saved.content).toBe("Shopping list\nMilk, eggs, bread, butter");
      expect(saved.updated_at).not.toBe(createdEditedAt);
      expect(saved.updated_at).toContain("2026-12-07");
    } finally {
      vi.useRealTimers();
    }
  });

  it("[AC-005] reflects the new first line in the notes-on-this-device panel after saving an edit", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    const note = store.add("Original title\nSome body text");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.openNoteById(note.id);
    await fixture.whenStable();

    component.draft.set("Renamed title\nSome body text");
    await fixture.whenStable();
    component.save();
    await fixture.whenStable();

    expect(store.notes().find((n) => n.id === note.id).title).toBe("Renamed title");
    expect(fixture.nativeElement.textContent).toContain("Renamed title");
    expect(fixture.nativeElement.textContent).not.toContain("Original title");
  });

  it("[AC-006] removes the note from storage and the list when a delete is confirmed", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    const keep = store.add("Keep this note\nSome body text");
    const gone = store.add("Delete this note\nSome other body text");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.openNoteById(gone.id);
    await fixture.whenStable();

    component.askDelete();
    await fixture.whenStable();
    expect(component.confirmDelete()).toBe(true);

    component.deleteNow();
    await fixture.whenStable();

    expect(store.notes().find((n) => n.id === gone.id)).toBeUndefined();
    expect(store.notes().length).toBe(1);
    expect(store.notes()[0].id).toBe(keep.id);
    const asideList = fixture.nativeElement.querySelector("aside")?.textContent ?? "";
    expect(asideList).not.toContain("Delete this note");
  });

  it("[AC-007] retains the note and still shows it when a delete is cancelled before confirming", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    const note = store.add("A note to keep\nSome body text");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.openNoteById(note.id);
    await fixture.whenStable();

    component.askDelete();
    await fixture.whenStable();
    expect(component.confirmDelete()).toBe(true);

    component.cancelDelete();
    await fixture.whenStable();

    expect(component.confirmDelete()).toBe(false);
    expect(store.notes().find((n) => n.id === note.id)).toBeTruthy();
    expect(store.notes().length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain("A note to keep");
  });

  it("[AC-016] lays out the editor and the notes-on-this-device panel side by side for a large screen", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("First note\nFirst body");
    store.add("Second note\nSecond body");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const grid = root.querySelector("section")?.parentElement as HTMLElement;
    // From the lg breakpoint up, the editor and the note list sit in two columns.
    expect(grid.className).toContain("lg:grid-cols-");
    const aside = root.querySelector("aside") as HTMLElement;
    expect(aside.className).toContain("lg:border-l-2");
  });

  it("[AC-017] stacks the editor above the notes list and wraps long text on a small screen", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("A".repeat(80) + "\nSome body text");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const heading = root.querySelector("h1") as HTMLElement;
    // Long, unbroken text wraps instead of forcing a horizontal scrollbar.
    expect(heading.className).toContain("break-words");

    const textarea = root.querySelector("#note-text") as HTMLElement;
    expect(textarea.className).toContain("break-words");
    expect(textarea.className).toContain("w-full");
  });
});
