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
});
