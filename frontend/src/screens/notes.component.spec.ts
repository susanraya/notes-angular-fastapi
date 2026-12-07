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
});
