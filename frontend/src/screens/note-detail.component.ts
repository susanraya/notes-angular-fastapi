// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  .nt-row{transition:background-color .12s ease}
  .nt-row:hover{background:color-mix(in srgb,currentColor 7%,transparent)}
  .nt-row:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
  .nt-sep{border-top:2px solid color-mix(in srgb,currentColor 14%,transparent)}
  .nt-panel{animation:nt-in .14s ease-out}
  @keyframes nt-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
  .nt-sk{background:color-mix(in srgb,currentColor 12%,transparent);animation:nt-pulse 1.4s ease-in-out infinite}
  @keyframes nt-pulse{0%,100%{opacity:1}50%{opacity:.4}}
  @media (prefers-reduced-motion:reduce){.nt-panel,.nt-sk{animation:none}}
  .nt-area:focus{outline:2px solid currentColor;outline-offset:2px}
  .nt-num{font-variant-numeric:tabular-nums}
</style>

<div class="min-h-full px-4 py-6 sm:px-6 lg:px-8"
     [style.font-family]="brand.fontBody"
     [style.color]="brand.primaryColor"
     [style.background-color]="brand.backgroundColor"
     (keydown.escape)="dismissPanels()">
  <div class="mx-auto w-full max-w-6xl">

    <button uiButton variant="ghost" size="sm" class="-ml-2" (click)="navigate('notes')">
      <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
      All notes
    </button>

    <header class="mt-3 flex flex-wrap items-end justify-between gap-4 border-b-2 pb-4" [style.border-color]="brand.primaryColor">
      <div class="min-w-0">
        <h1 class="text-[32px] font-bold leading-tight tracking-tight sm:text-[36px]" [style.font-family]="brand.fontHeading">{{ headingTitle() }}</h1>
        <p class="mt-2 max-w-[62ch] text-sm" [style.color]="brand.neutralColor">{{ subline() }}</p>
      </div>
      @if (state() !== 'loading' && state() !== 'blocked') {
        <div class="flex flex-wrap items-center gap-2">
          <button uiButton variant="secondary" size="sm" (click)="startNew()">
            <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
            New note
          </button>
          <button uiButton variant="secondary" size="sm" (click)="askDelete()" [disabled]="isNew() || !openNote()">
            <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
            Delete
          </button>
          <button uiButton size="sm" (click)="save()" [disabled]="!dirty()">Save changes</button>
        </div>
      }
    </header>

    @switch (state()) {

      @case ('loading') {
        <div class="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]" aria-busy="true">
          <div>
            <p class="text-sm" [style.color]="brand.neutralColor">Opening this note from your browser storage.</p>
            <div class="mt-4 h-5 w-40 nt-sk"></div>
            <div class="mt-3 h-80 w-full nt-sk"></div>
            <div class="mt-4 h-5 w-64 nt-sk"></div>
            <div class="mt-2 h-5 w-52 nt-sk"></div>
          </div>
          <div class="space-y-3">
            <div class="h-4 w-32 nt-sk"></div>
            <div class="h-10 w-full nt-sk"></div>
            <div class="h-10 w-full nt-sk"></div>
            <div class="h-10 w-full nt-sk"></div>
          </div>
        </div>
      }

      @case ('blocked') {
        <section class="mt-6 max-w-[70ch] border-2 p-6" [style.border-color]="brand.primaryColor">
          <h2 class="text-lg font-bold tracking-tight">This browser will not let the app store notes</h2>
          <p class="mt-3 text-sm leading-6" [style.color]="brand.neutralColor">
            Your notes live in this browser's own storage, so the app needs permission to keep site data here.
            A private window, or the setting that blocks all site data, refuses that write. Nothing typed on this
            screen can be kept until it is allowed.
          </p>
          <p class="mt-3 text-sm leading-6" [style.color]="brand.neutralColor">
            Open the app in a normal window, or allow site data for this site in your browser settings, then check again.
          </p>
          <div class="mt-5 flex flex-wrap gap-2">
            <button uiButton size="sm" (click)="setState('ready')">Check storage again</button>
            <button uiButton variant="ghost" size="sm" (click)="navigate('help')">How on-device storage works</button>
          </div>
        </section>
      }

      @default {
        <div class="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">

          <section class="min-w-0" aria-labelledby="editor-heading">
            <h2 id="editor-heading" class="sr-only">Note text</h2>

            @if (state() === 'stale') {
              <div class="nt-panel mb-4 flex flex-wrap items-center gap-3 border-2 px-3 py-2 text-sm" [style.border-color]="brand.neutralColor">
                <ui-icon name="Clock" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                <span class="min-w-0">This tab is showing the copy read at 08:02. Another tab saved this note after that.</span>
                <button uiButton variant="secondary" size="sm" (click)="reloadFromDevice()">Reload this note</button>
              </div>
            }

            @if (state() === 'error') {
              <div class="nt-panel mb-4 border-2 p-4" [style.border-color]="brand.accentColor" role="alert">
                <h3 class="flex items-start gap-2 text-sm font-bold" [style.color]="brand.accentColor">
                  <ui-icon name="AlertCircle" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                  This note was not saved
                </h3>
                <p class="mt-2 max-w-[62ch] text-sm leading-6" [style.color]="brand.neutralColor">
                  The browser refused the write to on-device storage, usually because it is full. Your text below is
                  exactly as you left it, so nothing has been lost yet.
                </p>
                <div class="mt-3 flex flex-wrap gap-2">
                  <button uiButton size="sm" (click)="retrySave()">Try saving again</button>
                  <button uiButton variant="ghost" size="sm" (click)="navigate('help')">How on-device storage works</button>
                </div>
              </div>
            }

            @if (pendingId()) {
              <div class="nt-panel mb-4 border-2 p-4" [style.border-color]="brand.neutralColor" role="group" aria-label="Unsaved changes">
                <h3 class="text-sm font-bold">You have unsaved changes in {{ headingTitle() }}</h3>
                <p class="mt-2 text-sm" [style.color]="brand.neutralColor">{{ pendingCopy() }}</p>
                <div class="mt-3 flex flex-wrap gap-2">
                  <button uiButton size="sm" (click)="saveAndSwitch()">Save, then open</button>
                  <button uiButton variant="secondary" size="sm" (click)="discardAndSwitch()">Discard changes</button>
                  <button uiButton variant="ghost" size="sm" (click)="cancelSwitch()">Keep editing</button>
                </div>
              </div>
            }

            @if (confirmDelete() && openNote()) {
              <div class="nt-panel mb-4 border-2 p-4" [style.border-color]="brand.accentColor" role="group" aria-label="Confirm delete">
                <h3 class="text-sm font-bold">Delete {{ openTitle() }}?</h3>
                <p class="mt-2 max-w-[62ch] text-sm leading-6" [style.color]="brand.neutralColor">
                  It is removed from this browser straight away. There is no backup copy and no undo.
                </p>
                <div class="mt-3 flex flex-wrap gap-2">
                  <button uiButton variant="secondary" size="sm" (click)="cancelDelete()">Keep note</button>
                  <button uiButton size="sm" class="text-white"
                          [style.background-color]="brand.accentColor"
                          [style.border-color]="brand.accentColor"
                          (click)="deleteNow()">
                    <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                    Delete note
                  </button>
                </div>
              </div>
            }

            @if (!openNote() && !isNew()) {
              <ui-empty title="Nothing is stored in this browser"
                        description="The last note on this device was deleted. Start again and the list fills back up.">
                <button uiButton size="sm" (click)="startNew()">
                  <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  Write a note
                </button>
              </ui-empty>
            } @else {
              <div class="mb-3 flex min-h-[28px] flex-wrap items-center gap-3">
                @if (dirty()) {
                  <span class="inline-flex items-center gap-2 border-2 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em]"
                        [style.border-color]="brand.accentColor" [style.color]="brand.accentColor">
                    <ui-icon name="AlertCircle" class="h-3.5 w-3.5" aria-hidden="true"></ui-icon>
                    Unsaved
                  </span>
                  <span class="text-sm" [style.color]="brand.neutralColor">Save to write this to your browser.</span>
                } @else if (flash()) {
                  <span class="inline-flex items-center gap-2 text-sm">
                    <ui-icon name="Check" class="h-4 w-4" aria-hidden="true"></ui-icon>
                    {{ flash() }}
                  </span>
                }
              </div>

              <label uiLabel for="note-text" class="block text-[11px] font-bold uppercase tracking-[0.14em]">Note text</label>
              <p id="note-help" class="mt-1 text-sm" [style.color]="brand.neutralColor">
                Plain text. The first line becomes the title in your list.
              </p>
              <textarea uiTextarea id="note-text" name="note-text" rows="16"
                        class="nt-area mt-2 h-96 w-full border-2 p-4 text-[15px] leading-7"
                        [style.border-color]="brand.primaryColor"
                        [attr.aria-describedby]="fieldError() ? 'note-help note-error' : 'note-help'"
                        [attr.aria-invalid]="fieldError() ? 'true' : null"
                        [(ngModel)]="draft"></textarea>

              @if (fieldError()) {
                <p id="note-error" class="mt-2 flex items-start gap-2 text-sm font-semibold" [style.color]="brand.accentColor">
                  <ui-icon name="AlertCircle" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                  {{ fieldError() }}
                </p>
              }

              <h3 class="mt-8 text-[11px] font-bold uppercase tracking-[0.14em]">Record</h3>
              <table uiTable class="nt-num mt-2 w-full text-sm">
                <tbody uiTBody>
                  <tr uiTR><th uiTH scope="row" class="w-44 text-left font-medium">Created</th><td uiTD>{{ createdLabel() }}</td></tr>
                  <tr uiTR><th uiTH scope="row" class="text-left font-medium">Last edited</th><td uiTD>{{ editedLabel() }}</td></tr>
                  <tr uiTR><th uiTH scope="row" class="text-left font-medium">Words</th><td uiTD>{{ words() }}</td></tr>
                  <tr uiTR><th uiTH scope="row" class="text-left font-medium">Characters</th><td uiTD>{{ chars() }}</td></tr>
                  <tr uiTR><th uiTH scope="row" class="text-left font-medium">Note id</th><td uiTD>{{ idLabel() }}</td></tr>
                  <tr uiTR><th uiTH scope="row" class="text-left font-medium">Stored in</th><td uiTD>This browser on this device. No server copy, no sync.</td></tr>
                </tbody>
              </table>
            }
          </section>

          <aside aria-labelledby="recent-heading" class="lg:border-l-2 lg:pl-6" [style.border-color]="brand.primaryColor">
            <h2 id="recent-heading" class="text-[11px] font-bold uppercase tracking-[0.14em]">Notes on this device</h2>
            <p class="nt-num mt-1 text-xs" [style.color]="brand.neutralColor">{{ notes().length }} saved, newest edit first</p>

            @if (notes().length === 0) {
              <p class="mt-4 text-sm" [style.color]="brand.neutralColor">Nothing here yet. The note you save first appears at the top.</p>
            } @else {
              <ul class="mt-4">
                @for (n of notes(); track n.id) {
                  <li class="nt-sep first:border-t-0">
                    <button class="nt-row flex w-full items-start gap-3 px-2 py-3 text-left"
                            (click)="openNoteById(n.id)"
                            [attr.aria-current]="n.id === openId() ? 'true' : null">
                      <span class="mt-1 block h-4 w-1 shrink-0"
                            [style.background-color]="n.id === openId() ? brand.accentColor : 'transparent'"
                            aria-hidden="true"></span>
                      <span class="min-w-0 flex-1">
                        <span class="block truncate text-sm font-medium">{{ n.title }}</span>
                        <span class="nt-num mt-1 flex flex-wrap items-center gap-2 text-xs" [style.color]="brand.neutralColor">
                          <span>{{ n.updated_at }}</span>
                          @if (n.id === openId()) {
                            <span class="font-bold uppercase tracking-[0.1em]" [style.color]="brand.accentColor">Open</span>
                          }
                        </span>
                      </span>
                      <ui-icon name="ChevronRight" class="mt-1 h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                    </button>
                  </li>
                }
              </ul>
              <button uiButton variant="ghost" size="sm" class="mt-3 -ml-2" (click)="navigate('notes')">Search all notes</button>
            }
          </aside>
        </div>
      }
    }

    <div class="mt-10 flex flex-wrap items-center gap-3 border-t-2 pt-4" [style.border-color]="brand.primaryColor">
      <label uiLabel for="state-preview" class="text-[11px] font-bold uppercase tracking-[0.14em]">Preview state</label>
      <select uiSelect id="state-preview" class="w-60" [ngModel]="state()" (ngModelChange)="setState($event)">
        <option value="ready">Reading and editing</option>
        <option value="loading">Opening from this device</option>
        <option value="stale">Older copy in this tab</option>
        <option value="error">Save refused</option>
        <option value="blocked">Storage blocked</option>
      </select>
      <p class="max-w-[46ch] text-xs" [style.color]="brand.neutralColor">Design preview. It does not change what is stored in your browser.</p>
    </div>

  </div>
</div>
`;

@Component({
  selector: "app-note-detail-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  now = '7 Dec 2026, 14:36';
  nextNum = signal(215);

  notes = signal([
    {
      id: 'n-214',
      title: 'Flat viewing checklist',
      created_at: '3 Dec 2026, 08:12',
      updated_at: '7 Dec 2026, 09:14',
      content: "Flat viewing checklist\n\nAsk when the boiler was last serviced and whether the landlord still holds the certificate.\nCheck the mobile signal in the back bedroom. It was one bar last time.\nBins go out Tuesday night, recycling every other week.\nRent 1,275 a month, deposit five weeks, free from 2 February.\nAgent is Hollis and Court, ask for Dervla.\n\nSecond viewing booked for Saturday at 11. Bring the tape measure for the alcove."
    },
    {
      id: 'n-213',
      title: 'Sourdough, second try at 70% hydration',
      created_at: '29 Nov 2026, 17:40',
      updated_at: '6 Dec 2026, 20:02',
      content: "Sourdough, second try at 70% hydration\n\n400g strong white, 100g wholemeal, 350g water, 10g salt.\nLevain at 9pm, bulk until noon, four sets of folds.\nThe first loaf came out dense. Shorten the bulk by an hour and bake with the lid on for 22 minutes."
    },
    {
      id: 'n-212',
      title: "Call the surgery about Mum's referral",
      created_at: '24 Nov 2026, 09:05',
      updated_at: '6 Dec 2026, 16:40',
      content: "Call the surgery about Mum's referral\n\nAsk for Dr Ellery's secretary, the line opens at 8.30.\nThe reference on the letter is RF-20884.\nThey said six weeks from 12 November, so chase again on the 24th if nothing has arrived."
    },
    {
      id: 'n-211',
      title: 'Books Ines listed at dinner',
      created_at: '5 Dec 2026, 22:11',
      updated_at: '5 Dec 2026, 22:17',
      content: "Books Ines listed at dinner\n\nThe Dawn of Everything, Graeber and Wengrow\nA Month in the Country, J L Carr\nThe Peregrine, Baker. She said read it slowly.\nCheck the Bearpit stall on Saturday before buying any of them new."
    },
    {
      id: 'n-210',
      title: 'Bike: rear brake rubbing',
      created_at: '4 Dec 2026, 11:02',
      updated_at: '4 Dec 2026, 11:05',
      content: "Bike: rear brake rubbing\n\nIt started after the wheel came out on Sunday, so the wheel is probably not sitting square in the dropouts.\nLoosen the quick release and reseat it first. If it still rubs, the caliper needs centring.\nSpare pads are in the blue tin on the shelf."
    },
    {
      id: 'n-209',
      title: 'Router reset steps',
      created_at: '18 Oct 2026, 19:22',
      updated_at: '3 Dec 2026, 08:51',
      content: "Router reset steps\n\nHold the pinhole on the back for ten seconds until the light blinks amber.\nThe network name and key are printed on the sticker under the unit.\nIt takes about four minutes to come back. Do not unplug it in between."
    },
    {
      id: 'n-208',
      title: "Gift ideas for Dad's 70th",
      created_at: '21 Nov 2026, 12:48',
      updated_at: '1 Dec 2026, 19:30',
      content: "Gift ideas for Dad's 70th\n\nLunch at the Lido is booked for 14 March, twelve people.\nIdeas so far: the Mendips map framed, a thermos that actually holds heat, the Bill Evans box set.\nAsk Rhian what she is getting so we do not double up."
    },
    {
      id: 'n-207',
      title: 'Questions for the letting agent',
      created_at: '29 Nov 2026, 13:04',
      updated_at: '29 Nov 2026, 13:12',
      content: "Questions for the letting agent\n\nHow long has the flat been empty?\nIs the deposit protected, and in which scheme?\nAre there plans to sell within the next two years?\nWho handles repairs out of hours?"
    }
  ]);

  openId = signal('n-214');
  isNew = signal(false);
  draft = signal("Flat viewing checklist\n\nAsk when the boiler was last serviced and whether the landlord still holds the certificate.\nCheck the mobile signal in the back bedroom. It was one bar last time.\nBins go out Tuesday night, recycling every other week.\nRent 1,275 a month, deposit five weeks, free from 2 February.\nAgent is Hollis and Court, ask for Dervla.\n\nSecond viewing booked for Saturday at 11. Bring the tape measure for the alcove.");

  state = signal('ready');
  flash = signal(null);
  fieldError = signal(null);
  confirmDelete = signal(false);
  pendingId = signal(null);

  openNote = computed(() => this.notes().find((n) => n.id === this.openId()) || null);
  openTitle = computed(() => (this.openNote() ? this.openNote().title : 'this note'));

  dirty = computed(() => {
    if (this.isNew()) return this.draft().length > 0;
    const n = this.openNote();
    return !!n && this.draft() !== n.content;
  });

  headingTitle = computed(() => {
    if (this.isNew()) return this.firstLine(this.draft()) || 'New note';
    return this.openNote() ? this.openNote().title : 'No note open';
  });

  subline = computed(() => {
    if (this.isNew()) return 'Not saved yet. Nothing is written to this browser until you save.';
    const n = this.openNote();
    if (!n) return 'This browser holds no notes right now.';
    return 'Edited ' + n.updated_at + '. Kept in this browser on this device only.';
  });

  createdLabel = computed(() => (this.isNew() || !this.openNote() ? 'Not saved yet' : this.openNote().created_at));
  editedLabel = computed(() => (this.isNew() || !this.openNote() ? 'Not saved yet' : this.openNote().updated_at));
  idLabel = computed(() => (this.isNew() || !this.openNote() ? 'Given when you save' : this.openNote().id));
  words = computed(() => this.draft().trim().split(/\s+/).filter((w) => w.length > 0).length);
  chars = computed(() => this.draft().length);

  pendingCopy = computed(() => {
    const p = this.pendingId();
    if (!p) return '';
    if (p === 'new') return 'Starting a new note leaves these edits behind.';
    const n = this.notes().find((x) => x.id === p);
    return 'Opening ' + (n ? n.title : 'another note') + ' leaves these edits behind.';
  });

  firstLine(text) {
    const line = text.split('\n').map((s) => s.trim()).find((s) => s.length > 0);
    return line ? line.slice(0, 70) : '';
  }

  setState(value) {
    this.state.set(value);
    this.flash.set(null);
    this.fieldError.set(null);
    this.confirmDelete.set(false);
    this.pendingId.set(null);
  }

  dismissPanels() {
    this.confirmDelete.set(false);
    this.pendingId.set(null);
  }

  loadInto(id) {
    const n = this.notes().find((x) => x.id === id);
    this.openId.set(n ? n.id : null);
    this.draft.set(n ? n.content : '');
    this.isNew.set(false);
    this.confirmDelete.set(false);
    this.fieldError.set(null);
    this.flash.set(null);
    this.pendingId.set(null);
    if (this.state() === 'error') this.state.set('ready');
  }

  openNoteById(id) {
    if (id === this.openId() && !this.isNew()) return;
    if (this.dirty()) { this.pendingId.set(id); return; }
    this.loadInto(id);
  }

  startNew() {
    if (this.dirty()) { this.pendingId.set('new'); return; }
    this.beginNew();
  }

  beginNew() {
    this.isNew.set(true);
    this.openId.set(null);
    this.draft.set('');
    this.flash.set(null);
    this.fieldError.set(null);
    this.confirmDelete.set(false);
    this.pendingId.set(null);
  }

  save() {
    this.fieldError.set(null);
    const text = this.draft();
    if (!text.trim()) {
      if (this.isNew()) {
        this.isNew.set(false);
        const first = this.notes()[0];
        if (first) this.loadInto(first.id);
        else { this.openId.set(null); this.draft.set(''); }
        this.flash.set('Empty note discarded. Nothing was written to this browser.');
        return;
      }
      this.fieldError.set('A note needs at least one line of text. Type something, or delete the note instead.');
      return;
    }
    if (this.state() === 'error') return;

    const title = this.firstLine(text);
    if (this.isNew()) {
      const id = 'n-' + this.nextNum();
      this.nextNum.set(this.nextNum() + 1);
      const record = { id: id, title: title, content: text, created_at: this.now, updated_at: this.now };
      this.notes.set([record].concat(this.notes()));
      this.openId.set(id);
      this.isNew.set(false);
      this.flash.set('Saved to this browser at 14:36.');
      return;
    }

    const id = this.openId();
    const rest = this.notes().filter((n) => n.id !== id);
    const current = this.notes().find((n) => n.id === id);
    if (!current) return;
    const updated = { id: id, title: title, content: text, created_at: current.created_at, updated_at: this.now };
    this.notes.set([updated].concat(rest));
    this.flash.set('Saved to this browser at 14:36.');
  }

  retrySave() {
    this.state.set('ready');
    this.save();
  }

  reloadFromDevice() {
    const n = this.openNote();
    this.state.set('ready');
    if (n) this.draft.set(n.content);
    this.flash.set('Reloaded from this browser.');
  }

  saveAndSwitch() {
    const target = this.pendingId();
    this.save();
    this.pendingId.set(null);
    if (target === 'new') this.beginNew();
    else if (target) this.loadInto(target);
  }

  discardAndSwitch() {
    const target = this.pendingId();
    this.pendingId.set(null);
    if (target === 'new') this.beginNew();
    else if (target) this.loadInto(target);
  }

  cancelSwitch() {
    this.pendingId.set(null);
  }

  askDelete() {
    if (!this.openNote()) return;
    this.flash.set(null);
    this.confirmDelete.set(true);
  }

  cancelDelete() {
    this.confirmDelete.set(false);
    this.flash.set('Delete cancelled. The note is still here.');
  }

  deleteNow() {
    const id = this.openId();
    const gone = this.openTitle();
    const rest = this.notes().filter((n) => n.id !== id);
    this.notes.set(rest);
    this.confirmDelete.set(false);
    if (rest.length > 0) {
      this.loadInto(rest[0].id);
      this.flash.set('Deleted ' + gone + ' from this browser.');
    } else {
      this.openId.set(null);
      this.isNew.set(false);
      this.draft.set('');
      this.flash.set(null);
    }
  }
}
