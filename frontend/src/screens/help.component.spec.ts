import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import Screen from "./help.component";

describe("Help & About screen", () => {
  it("[AC-015] states notes are stored only in this browser on this device", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain("Your notes live in this browser, on this device. Nowhere else.");
    expect(text).toContain(
      "There is no account and no server behind this app. Every note you type is written to this browser's own storage and stays there. Nothing is uploaded, nothing is synced, and no copy is kept for you anywhere else. If this browser's data is cleared, or you open the app somewhere else, the list will be empty.",
    );
  });

  it("[AC-015] states notes are not synced or backed up to any server", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain("Not synced.");
    expect(text).toContain("No copy exists on any server.");
    expect(text).toContain("Not backed up.");
  });

  it("[AC-015] states notes are lost if browser data is cleared or a different browser or device is used", async () => {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });

    const fixture = TestBed.createComponent(Screen);
    fixture.detectChanges();
    await fixture.whenStable();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain("Clearing browsing data, cookies or site data for this page.");
    expect(text).toContain(
      "Opening this app in another browser or on another device shows an empty list.",
    );
  });
});
