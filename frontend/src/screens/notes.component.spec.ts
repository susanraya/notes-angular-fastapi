import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import Screen from "./notes.component";
import { NotesStore } from "@/lib/notes-store";

describe("Notes screen", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("[AC-001] shows a newly saved note in the notes list", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("Grocery list\nMilk, eggs, bread");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Grocery list");
  });

  it("[AC-002] never shows an empty note: the list stays empty when none was saved", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    TestBed.inject(NotesStore);

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.notes().length).toBe(0);
    expect(fixture.nativeElement.textContent).toContain("No notes yet.");
  });

  it("[AC-005] shows the updated title in the list after a note's first line is edited and saved", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    const note = store.add("Original title\nSome body text");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Original title");

    store.update(note.id, "Renamed title\nSome body text");
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Renamed title");
    expect(fixture.nativeElement.textContent).not.toContain("Original title");
  });

  it("[AC-016] lays out the search field and every column for a large screen", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("Grocery list\nMilk, eggs, bread");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const search = root.querySelector("#notes-search") as HTMLInputElement;
    // The search field grows to a fixed, comfortable width from the sm breakpoint up.
    expect(search.className).toContain("sm:w-72");

    const headers = Array.from(root.querySelectorAll("thead th")).map((th) =>
      th.textContent?.trim(),
    );
    expect(headers).toEqual(["Select", "ID", "Title", "Preview", "Edited", "Created", "Words"]);

    // Every column, including the ones hidden on small screens, is restored from sm/md up.
    const idHeader = root.querySelectorAll("thead th")[1] as HTMLElement;
    const previewHeader = root.querySelectorAll("thead th")[3] as HTMLElement;
    expect(idHeader.className).toContain("sm:table-cell");
    expect(previewHeader.className).toContain("md:table-cell");
  });

  it("[AC-017] hides the lower-priority columns and stretches the search field on a small screen", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("Grocery list\nMilk, eggs, bread");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const search = root.querySelector("#notes-search") as HTMLInputElement;
    // Full-width by default, so it never forces the layout wider than a small viewport.
    expect(search.className).toContain("w-full");

    const headers = Array.from(root.querySelectorAll("thead th")) as HTMLElement[];
    const [, idHeader, , previewHeader, , createdHeader, wordsHeader] = headers;
    // ID, Preview, Created and Words are collapsed by default so the small screen never
    // needs to scroll horizontally to read the Title and Edited columns.
    expect(idHeader.className).toContain("hidden");
    expect(previewHeader.className).toContain("hidden");
    expect(createdHeader.className).toContain("hidden");
    expect(wordsHeader.className).toContain("hidden");

    const table = root.querySelector("table") as HTMLTableElement;
    expect(table.className).not.toContain("min-w-");
  });

  it("[AC-006] removes a confirmed-deleted note from storage so it no longer appears in the list", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    const keep = store.add("Keep this note\nSome body text");
    const gone = store.add("Delete this note\nSome other body text");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.toggle(gone.id);
    component.askDelete();
    await fixture.whenStable();
    expect(component.confirming()).toBe(true);

    component.deleteSelected();
    await fixture.whenStable();

    expect(store.notes().find((n) => n.id === gone.id)).toBeUndefined();
    expect(store.notes().length).toBe(1);
    expect(store.notes()[0].id).toBe(keep.id);
    expect(fixture.nativeElement.textContent).not.toContain("Delete this note");
  });

  it("[AC-007] keeps the note in the list when a delete is cancelled before confirming", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    const note = store.add("A note to keep\nSome body text");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;
    component.toggle(note.id);
    component.askDelete();
    await fixture.whenStable();
    expect(component.confirming()).toBe(true);

    component.cancelDelete();
    await fixture.whenStable();

    expect(component.confirming()).toBe(false);
    expect(store.notes().find((n) => n.id === note.id)).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain("A note to keep");
  });

  it("[AC-018] lets notes be created and viewed with no payment, subscription, billing or sign-up prompt", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const store = TestBed.inject(NotesStore);
    store.add("Grocery list\nMilk, eggs, bread");

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const text = (fixture.nativeElement.textContent as string).toLowerCase();
    for (const word of [
      "payment",
      "subscription",
      "billing",
      "sign up",
      "sign-up",
      "upgrade",
      "trial",
      "pricing",
    ]) {
      expect(text).not.toContain(word);
    }
  });
});
