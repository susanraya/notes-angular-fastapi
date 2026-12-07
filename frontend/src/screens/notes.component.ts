// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
import { NotesStore } from "@/lib/notes-store";
const template = `
<div class="min-w-0 bg-white px-4 py-4 sm:px-6" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <div class="flex flex-wrap items-end justify-between gap-3 pb-4" [style.border-bottom]="rule">
    <div class="min-w-0">
      <p class="text-[11px] font-bold uppercase tracking-[0.18em]" [style.color]="brand.neutralColor">Stored on this device</p>
      <h1 class="mt-1 break-words text-3xl font-bold tracking-tight" [style.font-family]="brand.fontHeading">Notes</h1>
    </div>
    <button type="button" class="h-9 shrink-0 px-4 text-xs font-bold uppercase tracking-[0.14em] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" [style.background-color]="brand.primaryColor" [style.border-radius]="brand.radius" (click)="navigate('note-detail')">+ New note</button>
  </div>

  <div class="flex flex-wrap items-center gap-3 py-4">
    <div role="group" aria-label="Filter by when a note was last edited" class="flex flex-wrap" [style.border]="rule" [style.border-radius]="brand.radius">
      @for (v of views; track v; let i = $index) {
        <button type="button" [attr.aria-pressed]="view() === v" (click)="setView(v)" class="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current" [style.border-left]="i ? rule : 'none'" [style.background-color]="view() === v ? brand.primaryColor : '#fff'" [style.color]="view() === v ? '#fff' : brand.primaryColor">{{ v }}</button>
      }
    </div>
    <label for="notes-search" class="sr-only">Search note text</label>
    <input id="notes-search" [ngModel]="query()" (ngModelChange)="query.set($event)" placeholder="Search note text" class="h-9 w-full bg-white px-3 text-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current sm:w-72" [style.border]="rule" [style.border-radius]="brand.radius" />
    <p class="text-xs font-semibold tabular-nums sm:ml-auto" aria-live="polite">
      @if (status()) {
        {{ status() }}
      } @else if (picked().length) {
        {{ picked().length }} selected
      } @else {
        {{ rows().length }} notes
      }
    </p>
    @if (confirming()) {
      <button type="button" (click)="deleteSelected()" class="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" [style.background-color]="brand.accentColor" [style.border]="accentRule" [style.border-radius]="brand.radius">Confirm delete</button>
      <button type="button" (click)="cancelDelete()" class="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" [style.border]="rule" [style.border-radius]="brand.radius">Keep notes</button>
    } @else {
      <button type="button" [disabled]="!picked().length" (click)="askDelete()" class="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" [style.border]="rule" [style.border-radius]="brand.radius">Delete</button>
    }
  </div>

  <table class="w-full table-fixed text-[13px]" [style.border-top]="rule">
    <thead>
      <tr class="text-left text-[11px] uppercase tracking-[0.14em]" [style.border-bottom]="rule" [style.color]="brand.neutralColor">
        <th scope="col" class="w-8 py-2"><span class="sr-only">Select</span></th>
        <th scope="col" class="hidden w-14 py-2 font-bold sm:table-cell">ID</th>
        <th scope="col" class="py-2 font-bold">Title</th>
        <th scope="col" class="hidden py-2 font-bold md:table-cell">Preview</th>
        <th scope="col" class="w-20 py-2 font-bold sm:w-28">Edited</th>
        <th scope="col" class="hidden w-20 py-2 font-bold sm:table-cell">Created</th>
        <th scope="col" class="hidden w-16 py-2 text-right font-bold sm:table-cell">Words</th>
      </tr>
    </thead>
    <tbody>
      @for (n of pageRows(); track n.id) {
        <tr class="hover:bg-black/[0.03]" [style.border-bottom]="hair" [style.background-color]="picked().includes(n.id) ? selBg : null">
          <td class="py-2"><input type="checkbox" [attr.aria-label]="'Select ' + n.title" [checked]="picked().includes(n.id)" (change)="toggle(n.id)" [style.accent-color]="brand.primaryColor" /></td>
          <td class="hidden truncate py-2 tabular-nums sm:table-cell" [style.color]="brand.neutralColor">{{ n.id }}</td>
          <td class="max-w-0 py-2 font-semibold">
            <button type="button" class="block w-full truncate text-left hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" (click)="open(n)">{{ n.title }}</button>
          </td>
          <td class="hidden max-w-0 truncate py-2 md:table-cell" [style.color]="brand.neutralColor">{{ preview(n) }}</td>
          <td class="truncate py-2 tabular-nums">{{ edited(n) }}</td>
          <td class="hidden truncate py-2 tabular-nums sm:table-cell">{{ created(n) }}</td>
          <td class="hidden text-right font-semibold tabular-nums sm:table-cell">{{ words(n) }}</td>
        </tr>
      }
    </tbody>
  </table>

  @if (rows().length === 0) {
    @if (notes().length === 0) {
      <p class="py-10 text-center text-sm font-semibold" [style.border-bottom]="hair">No notes yet. Choose New note: the first line you type becomes the title.</p>
    } @else if (query().trim()) {
      <p class="py-10 text-center text-sm font-semibold" [style.border-bottom]="hair">No notes contain "{{ query().trim() }}". Clear the search to see all {{ notes().length }} notes.</p>
    } @else {
      <p class="py-10 text-center text-sm font-semibold" [style.border-bottom]="hair">Nothing was edited in this range. Switch back to All to see every note.</p>
    }
  }

  <div class="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs font-semibold tabular-nums">
    <span>Page {{ current() }} of {{ pages() }}</span>
    <span class="flex gap-2">
      <button type="button" class="h-8 px-3 font-bold uppercase disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" [style.border]="rule" [style.border-radius]="brand.radius" [disabled]="current() <= 1" (click)="prev()" aria-label="Previous page of notes">Prev</button>
      <button type="button" class="h-8 px-3 font-bold uppercase disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" [style.border]="rule" [style.border-radius]="brand.radius" [disabled]="current() >= pages()" (click)="next()" aria-label="Next page of notes">Next</button>
    </span>
  </div>
</div>
`;

@Component({
  selector: "app-notes-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  TODAY = "2026-12-07";
  YESTERDAY = "2026-12-06";
  MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  views = ["All", "Today", "Last 7 days", "Older"];
  pageSize = 8;

  private readonly store = inject(NotesStore);

  notes = this.store.notes;

  view = signal("All");
  query = signal("");
  picked = signal([]);
  page = signal(1);
  confirming = signal(false);
  status = signal("");

  get rule() {
    return "2px solid " + this.brand.primaryColor;
  }
  get accentRule() {
    return "2px solid " + this.brand.accentColor;
  }
  get hair() {
    return "1px solid color-mix(in srgb, " + this.brand.primaryColor + " 16%, transparent)";
  }
  get selBg() {
    return "color-mix(in srgb, " + this.brand.primaryColor + " 6%, transparent)";
  }

  sorted = computed(() => [...this.notes()].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1)));

  rows = computed(() => {
    const q = this.query().trim().toLowerCase();
    const v = this.view();
    return this.sorted().filter((n) => {
      const d = this.dayGap(n.updated_at);
      const inView =
        v === "All" ||
        (v === "Today" && d === 0) ||
        (v === "Last 7 days" && d >= 1 && d <= 7) ||
        (v === "Older" && d > 7);
      return inView && (q === "" || n.content.toLowerCase().includes(q));
    });
  });

  pages = computed(() => Math.max(1, Math.ceil(this.rows().length / this.pageSize)));
  current = computed(() => Math.min(this.page(), this.pages()));
  pageRows = computed(() =>
    this.rows().slice((this.current() - 1) * this.pageSize, this.current() * this.pageSize),
  );

  dayGap(stamp) {
    const day = stamp.split("T")[0];
    return Math.round((Date.parse(this.TODAY) - Date.parse(day)) / 86400000);
  }

  edited(n) {
    const parts = n.updated_at.split("T");
    const day = parts[0];
    const time = parts[1];
    if (day === this.TODAY) return "Today " + time;
    if (day === this.YESTERDAY) return "Yesterday " + time;
    const p = day.split("-");
    return this.MONTHS[Number(p[1]) - 1] + " " + p[2] + ", " + time;
  }

  created(n) {
    const p = n.created_at.split("-");
    return this.MONTHS[Number(p[1]) - 1] + " " + p[2];
  }

  preview(n) {
    const rest = n.content.split("\n").slice(1).join(" ").trim();
    return rest || "First line only.";
  }

  words(n) {
    const text = n.content.trim();
    return text ? text.split(/\s+/).length : 0;
  }

  setView(v) {
    this.view.set(v);
    this.page.set(1);
    this.status.set("");
  }

  toggle(id) {
    const p = this.picked();
    this.picked.set(p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
    this.confirming.set(false);
    this.status.set("");
  }

  askDelete() {
    if (!this.picked().length) return;
    this.status.set("");
    this.confirming.set(true);
  }

  cancelDelete() {
    this.confirming.set(false);
    this.status.set("Nothing deleted. Notes kept.");
  }

  deleteSelected() {
    const ids = this.picked();
    const count = ids.length;
    ids.forEach((id) => this.store.remove(id));
    this.picked.set([]);
    this.confirming.set(false);
    this.page.set(1);
    this.status.set(
      count === 1 ? "1 note deleted from this device." : count + " notes deleted from this device.",
    );
  }

  open(n) {
    this.navigate("note-detail");
  }

  prev() {
    this.page.set(Math.max(1, this.current() - 1));
  }

  next() {
    this.page.set(Math.min(this.pages(), this.current() + 1));
  }
}
