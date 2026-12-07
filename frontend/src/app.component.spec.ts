import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { AppComponent, routes } from "./app.component";

describe("App", () => {
  it("renders a screen inside the app shell and shows its menu", async () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl("/notes");
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain("Notes");
  });

  it("[AC-018] never shows a payment, subscription, billing or sign-up prompt in the app shell", async () => {
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl("/notes");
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
