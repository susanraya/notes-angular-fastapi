// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="bg-white" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <div class="flex items-end justify-between pb-4" [style.border-bottom]="rule">
    <div>
      <p class="text-[11px] font-bold uppercase tracking-[0.18em]" [style.color]="brand.neutralColor">Stored on this device</p>
      <h1 class="mt-1 text-3xl font-bold tracking-tight" [style.font-family]="brand.fontHeading">Notes</h1>
    </div>
    <button type="button" class="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" [style.background-color]="brand.primaryColor" [style.border-radius]="brand.radius" (click)="navigate('note-detail')">+ New note</button>
  </div>

  <div class="flex items-center gap-4 py-4">
    <div role="group" aria-label="Filter by when a note was last edited" class="flex" [style.border]="rule" [style.border-radius]="brand.radius">
      @for (v of views; track v; let i = $index) {
        <button type="button" [attr.aria-pressed]="view() === v" (click)="setView(v)" class="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current" [style.border-left]="i ? rule : 'none'" [style.background-color]="view() === v ? brand.primaryColor : '#fff'" [style.color]="view() === v ? '#fff' : brand.primaryColor">{{ v }}</button>
      }
    </div>
    <label for="notes-search" class="sr-only">Search note text</label>
    <input id="notes-search" [(ngModel)]="query" placeholder="Search note text" class="h-9 w-72 bg-white px-3 text-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current" [style.border]="rule" [style.border-radius]="brand.radius" />
    <p class="ml-auto text-xs font-semibold tabular-nums" aria-live="polite">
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

  <table class="w-full text-[13px]" [style.border-top]="rule">
    <thead>
      <tr class="text-left text-[11px] uppercase tracking-[0.14em]" [style.border-bottom]="rule" [style.color]="brand.neutralColor">
        <th scope="col" class="w-8 py-2"><span class="sr-only">Select</span></th>
        <th scope="col" class="py-2 font-bold">ID</th>
        <th scope="col" class="py-2 font-bold">Title</th>
        <th scope="col" class="py-2 font-bold">Preview</th>
        <th scope="col" class="py-2 font-bold">Edited</th>
        <th scope="col" class="py-2 font-bold">Created</th>
        <th scope="col" class="py-2 text-right font-bold">Words</th>
      </tr>
    </thead>
    <tbody>
      @for (n of pageRows(); track n.id) {
        <tr class="hover:bg-black/[0.03]" [style.border-bottom]="hair" [style.background-color]="picked().includes(n.id) ? selBg : null">
          <td class="py-2"><input type="checkbox" [attr.aria-label]="'Select ' + n.title" [checked]="picked().includes(n.id)" (change)="toggle(n.id)" [style.accent-color]="brand.primaryColor" /></td>
          <td class="py-2 tabular-nums" [style.color]="brand.neutralColor">{{ n.id }}</td>
          <td class="max-w-[22rem] py-2 font-semibold">
            <button type="button" class="block w-full truncate text-left hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current" (click)="open(n)">{{ n.title }}</button>
          </td>
          <td class="max-w-[20rem] truncate py-2" [style.color]="brand.neutralColor">{{ preview(n) }}</td>
          <td class="py-2 tabular-nums">{{ edited(n) }}</td>
          <td class="py-2 tabular-nums">{{ created(n) }}</td>
          <td class="py-2 text-right font-semibold tabular-nums">{{ words(n) }}</td>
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

  <div class="flex items-center justify-between pt-3 text-xs font-semibold tabular-nums">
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

  notes = signal([
    {
      id: "N-0184",
      title: "Sourdough starter: feed at 8am, 1:2:2",
      content: "Sourdough starter: feed at 8am, 1:2:2\nDark rye from the market stall, not the supermarket bag. Second fold after forty minutes, then into the fridge overnight.",
      created_at: "2026-11-02",
      updated_at: "2026-12-07T09:14",
    },
    {
      id: "N-0183",
      title: "Dentist moved to 14 January, 11:30",
      content: "Dentist moved to 14 January, 11:30\nAsk about the chipped molar on the lower left. Bring the referral letter from Dr Halvorsen.",
      created_at: "2026-12-06",
      updated_at: "2026-12-07T08:02",
    },
    {
      id: "N-0182",
      title: "Meter readings, flat 3B",
      content: "Meter readings, flat 3B\nGas 48217, electric 10934. Taken on the first Sunday of the month so the readings line up with the bill.",
      created_at: "2026-10-05",
      updated_at: "2026-12-06T19:41",
    },
    {
      id: "N-0181",
      title: "Books to look for at Dalston library",
      content: "Books to look for at Dalston library\nAnnie Ernaux, The Years. Mircea Cartarescu, Solenoid. The Gormenghast one Priya kept talking about on the bus.",
      created_at: "2026-09-18",
      updated_at: "2026-12-04T21:07",
    },
    {
      id: "N-0180",
      title: "Mum's chicken paprikash, over the phone",
      content: "Mum's chicken paprikash, over the phone\nOnions low and slow for twenty minutes. Paprika goes in off the heat or it turns bitter. Temper the sour cream with a ladle of sauce first.",
      created_at: "2026-08-11",
      updated_at: "2026-12-02T17:25",
    },
    {
      id: "N-0179",
      title: "Bike service: new chain, rear pads",
      content: "Bike service: new chain, rear pads\nThe shop on Morning Lane quoted 62 pounds including labour. Drop it off before nine, they shut at half five.",
      created_at: "2026-11-21",
      updated_at: "2026-11-30T12:50",
    },
    {
      id: "N-0178",
      title: "Packing list for Krakow, four nights",
      content: "Packing list for Krakow, four nights\nThermals, the grey coat, charger for the camera. Passport expires in March so it is still fine.",
      created_at: "2026-11-15",
      updated_at: "2026-11-28T07:36",
    },
    {
      id: "N-0177",
      title: "Things to raise in Tuesday's one to one",
      content: "Things to raise in Tuesday's one to one\nHandover for the December cover weeks. Whether the Thursday standup can move to Wednesday morning.",
      created_at: "2026-10-29",
      updated_at: "2026-11-19T22:13",
    },
    {
      id: "N-0176",
      title: "Radiator bleed key lives in the hall drawer",
      content: "Radiator bleed key lives in the hall drawer\nUnder the takeaway menus. Bleed the bedroom radiator first, it is always the loudest one.",
      created_at: "2026-09-02",
      updated_at: "2026-10-27T16:05",
    },
  ]);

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
      const inView = v === "All" || (v === "Today" && d === 0) || (v === "Last 7 days" && d >= 1 && d <= 7) || (v === "Older" && d > 7);
      return inView && (q === "" || n.content.toLowerCase().includes(q));
    });
  });

  pages = computed(() => Math.max(1, Math.ceil(this.rows().length / this.pageSize)));
  current = computed(() => Math.min(this.page(), this.pages()));
  pageRows = computed(() => this.rows().slice((this.current() - 1) * this.pageSize, this.current() * this.pageSize));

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
    this.notes.set(this.notes().filter((n) => !ids.includes(n.id)));
    this.picked.set([]);
    this.confirming.set(false);
    this.page.set(1);
    this.status.set(count === 1 ? "1 note deleted from this device." : count + " notes deleted from this device.");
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
