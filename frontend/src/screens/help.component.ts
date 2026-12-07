// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-full bg-white" [style.font-family]="brand.fontBody" [style.color]="brand.primaryColor">
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">

    <header class="border-b-2 pb-6" [style.border-color]="brand.primaryColor">
      <h1 class="text-3xl font-bold tracking-tight sm:text-4xl" [style.font-family]="brand.fontHeading">Help &amp; about</h1>
      <p class="mt-3 max-w-2xl text-base leading-relaxed" [style.color]="brand.neutralColor">
        How to write, find and remove notes, and exactly where those notes are kept. Read the storage note first: it is the one thing that can cost you your writing.
      </p>
    </header>

    <section aria-labelledby="storage-warning" class="mt-8 border-2 border-l-8 p-6 sm:p-8" [style.border-color]="brand.primaryColor" [style.border-left-color]="brand.accentColor">
      <h2 id="storage-warning" class="max-w-3xl text-2xl font-bold leading-snug tracking-tight sm:text-3xl" [style.font-family]="brand.fontHeading">
        Your notes live in this browser, on this device. Nowhere else.
      </h2>
      <p class="mt-4 max-w-2xl text-base leading-relaxed" [style.color]="brand.neutralColor">
        There is no account and no server behind this app. Every note you type is written to this browser's own storage and stays there. Nothing is uploaded, nothing is synced, and no copy is kept for you anywhere else. If this browser's data is cleared, or you open the app somewhere else, the list will be empty.
      </p>

      <ul class="mt-6 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
        @for (f of facts(); track f.text) {
          <li class="flex items-start gap-2 border-t-2 pt-3" [style.border-color]="brand.primaryColor">
            <ui-icon [name]="f.icon" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
            <span><span class="font-semibold">{{ f.label }}</span><span [style.color]="brand.neutralColor"> {{ f.text }}</span></span>
          </li>
        }
      </ul>

      <div class="mt-6 flex flex-wrap items-center gap-3 border-t-2 pt-5" [style.border-color]="brand.primaryColor">
        <input type="checkbox" uiCheckbox id="ack" class="h-5 w-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
               [style.outline-color]="brand.accentColor"
               [checked]="acknowledged()" (change)="setAck($event)">
        <label uiLabel for="ack" class="text-sm font-medium">I understand my notes are not backed up and can be lost.</label>
        @if (acknowledged()) {
          <span uiBadge variant="success" class="inline-flex items-center gap-1">
            <ui-icon name="CheckCircle" class="h-3.5 w-3.5" aria-hidden="true"></ui-icon>
            Noted on 7 Dec 2026
          </span>
        }
      </div>
    </section>

    <div class="mt-12 grid gap-12 lg:grid-cols-3">

      <section aria-labelledby="howto" class="lg:col-span-2">
        <h2 id="howto" class="text-xl font-bold tracking-tight" [style.font-family]="brand.fontHeading">How it works</h2>

        <div class="mt-4 flex flex-wrap items-end gap-3">
          <div class="min-w-[220px] flex-1">
            <label uiLabel for="help-search" class="text-[11px] font-semibold uppercase tracking-widest" [style.color]="brand.neutralColor">Search help</label>
            <div class="relative mt-1.5">
              <ui-icon name="Search" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true"></ui-icon>
              <input uiInput id="help-search" type="search" autocomplete="off"
                     class="w-full border-2 pl-9 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                     [style.border-color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                     placeholder="delete, first line, backup" [(ngModel)]="query">
            </div>
          </div>
          @if (query()) {
            <button uiButton variant="secondary" size="sm" type="button"
                    class="h-11 border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.border-color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                    (click)="clearSearch()">
              <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
              Clear
            </button>
          }
        </div>

        <p class="mt-3 text-xs" style="font-variant-numeric: tabular-nums" [style.color]="brand.neutralColor" aria-live="polite">
          Showing {{ results().length }} of {{ topics().length }} topics
        </p>

        @if (results().length === 0) {
          <div class="mt-4 border-2 p-6" [style.border-color]="brand.primaryColor">
            <ui-empty title="No topic matches that word"
                      description="The help covers writing a note, editing it, deleting it, searching, and how notes can be lost. Try 'delete', 'title' or 'backup'.">
              <button uiButton variant="secondary" type="button"
                      class="border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.border-color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                      (click)="clearSearch()">Show all topics</button>
            </ui-empty>
          </div>
        } @else {
          <ul class="mt-4 border-t-2" [style.border-color]="brand.primaryColor">
            @for (t of results(); track t.id) {
              <li class="border-b-2" [style.border-color]="brand.primaryColor">
                <h3>
                  <button type="button"
                          class="flex w-full items-start justify-between gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                          [style.outline-color]="brand.accentColor"
                          [attr.aria-expanded]="isOpen(t.id)" [attr.aria-controls]="'panel-' + t.id"
                          (click)="toggle(t.id)">
                    <span class="block">
                      <span class="block text-base font-semibold leading-tight">{{ t.title }}</span>
                      <span class="mt-1 block text-sm font-normal leading-relaxed" [style.color]="brand.neutralColor">{{ t.summary }}</span>
                    </span>
                    <ui-icon name="ChevronDown"
                             class="mt-1 h-4 w-4 shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none"
                             [class.rotate-180]="isOpen(t.id)" aria-hidden="true"></ui-icon>
                  </button>
                </h3>
                <div [id]="'panel-' + t.id"
                     class="overflow-hidden transition-all duration-200 ease-out motion-reduce:transition-none"
                     [class.max-h-0]="!isOpen(t.id)" [class.opacity-0]="!isOpen(t.id)" [class.invisible]="!isOpen(t.id)"
                     [class.max-h-96]="isOpen(t.id)" [class.opacity-100]="isOpen(t.id)">
                  <ol class="mb-5 ml-5 list-decimal space-y-2 pr-4 text-sm leading-relaxed" [style.color]="brand.neutralColor">
                    @for (s of t.steps; track s) { <li>{{ s }}</li> }
                  </ol>
                </div>
              </li>
            }
          </ul>
        }
      </section>

      <aside class="lg:col-span-1">
        <section aria-labelledby="ledger" class="border-2 p-5" [style.border-color]="brand.primaryColor">
          <div class="flex items-start justify-between gap-3">
            <h2 id="ledger" class="text-xl font-bold tracking-tight" [style.font-family]="brand.fontHeading">This device</h2>
            <button uiButton variant="secondary" size="sm" type="button"
                    class="border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.border-color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                    [disabled]="storageState() === 'checking'" (click)="recheck()">
              {{ storageState() === 'checking' ? 'Checking' : 'Check again' }}
            </button>
          </div>

          <p class="mt-2 flex items-center gap-1.5 text-xs" style="font-variant-numeric: tabular-nums" [style.color]="brand.neutralColor" aria-live="polite">
            <ui-icon name="Clock" class="h-3.5 w-3.5" aria-hidden="true"></ui-icon>
            @switch (storageState()) {
              @case ('checking') { <span>Reading this browser's storage</span> }
              @case ('error') { <span>Last check did not finish</span> }
              @default { <span>Checked {{ lastChecked() }}</span> }
            }
          </p>

          @switch (storageState()) {
            @case ('checking') {
              <div class="mt-4 space-y-3" aria-busy="true">
                @for (n of skeleton; track n) {
                  <div class="flex items-center justify-between gap-4 border-b-2 pb-3" [style.border-color]="brand.primaryColor">
                    <div class="h-3 w-24 animate-pulse motion-reduce:animate-none" style="background-color:#e5e5e5"></div>
                    <div class="h-3 w-16 animate-pulse motion-reduce:animate-none" style="background-color:#e5e5e5"></div>
                  </div>
                }
              </div>
            }
            @case ('error') {
              <div class="mt-4 border-2 p-4" [style.border-color]="brand.accentColor">
                <p class="flex items-center gap-2 text-sm font-semibold" [style.color]="brand.accentColor">
                  <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
                  Storage blocked
                </p>
                <p class="mt-2 text-sm leading-relaxed" [style.color]="brand.neutralColor">
                  This browser is refusing site data for this page, so new notes cannot be written. Allow site data for this page, or leave the private window, then check again.
                </p>
                <button uiButton variant="secondary" size="sm" type="button"
                        class="mt-3 border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        [style.border-color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                        (click)="recheck()">Check again</button>
              </div>
            }
            @default {
              <table uiTable class="mt-4 w-full text-sm" style="font-variant-numeric: tabular-nums">
                <caption class="sr-only">What is stored in this browser</caption>
                <thead uiTHead>
                  <tr uiTR>
                    <th uiTH scope="col" class="border-b-2 pb-2 text-left text-[11px] font-semibold uppercase tracking-widest" [style.border-color]="brand.primaryColor">Item</th>
                    <th uiTH scope="col" class="border-b-2 pb-2 text-right text-[11px] font-semibold uppercase tracking-widest" [style.border-color]="brand.primaryColor">Value</th>
                  </tr>
                </thead>
                <tbody uiTBody>
                  @for (r of ledger(); track r.item) {
                    <tr uiTR class="border-b-2" [style.border-color]="brand.primaryColor">
                      <td uiTD class="py-2.5 pr-3 align-top" [style.color]="brand.neutralColor">{{ r.item }}</td>
                      <td uiTD class="py-2.5 text-right align-top font-semibold"
                          [style.color]="r.flag ? brand.accentColor : brand.primaryColor">{{ r.value }}</td>
                    </tr>
                  }
                </tbody>
              </table>
              <p class="mt-3 text-xs leading-relaxed" [style.color]="brand.neutralColor">
                Figures come from this browser only. No request leaves the device to produce them.
              </p>
            }
          }
        </section>

        <section aria-labelledby="about" class="mt-6 border-2 p-5" [style.border-color]="brand.primaryColor">
          <h2 id="about" class="text-xl font-bold tracking-tight" [style.font-family]="brand.fontHeading">About</h2>
          <dl class="mt-3 space-y-2 text-sm" style="font-variant-numeric: tabular-nums">
            @for (a of about; track a.term) {
              <div class="flex items-baseline justify-between gap-4">
                <dt [style.color]="brand.neutralColor">{{ a.term }}</dt>
                <dd class="font-semibold">{{ a.detail }}</dd>
              </div>
            }
          </dl>
          <p class="mt-4 text-sm leading-relaxed" [style.color]="brand.neutralColor">
            Plain text, one person, one browser. No sign-in, no subscription, no cost, and nothing to cancel.
          </p>
          <div class="mt-5 flex flex-wrap gap-2 border-t-2 pt-4" [style.border-color]="brand.primaryColor">
            <button uiButton type="button"
                    class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.outline-color]="brand.accentColor" (click)="navigate('notes')">
              <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
              Back to notes
            </button>
            <button uiButton variant="secondary" type="button"
                    class="border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.border-color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                    (click)="navigate('note-detail')">
              <ui-icon name="FileText" class="h-4 w-4" aria-hidden="true"></ui-icon>
              Open last note
            </button>
          </div>
        </section>
      </aside>
    </div>
  </div>
</div>
`;

@Component({
  selector: "app-help-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  query = signal('');
  openId = signal('create');
  acknowledged = signal(false);
  storageState = signal('ready');
  lastChecked = signal('7 Dec 2026, 09:14');
  checks = signal(0);
  skeleton = [1, 2, 3, 4, 5, 6];

  about = [
    { term: 'Version', detail: '1.4.0' },
    { term: 'Released', detail: '2 Dec 2026' },
    { term: 'Accounts', detail: 'None' },
    { term: 'Price', detail: 'Free' }
  ];

  facts = signal([
    { icon: 'X', label: 'Not synced.', text: 'No copy exists on any server.' },
    { icon: 'X', label: 'Not backed up.', text: 'Deleting is final, there is no bin.' },
    { icon: 'Check', label: 'Private.', text: 'Text never leaves this browser.' },
    { icon: 'Check', label: 'Offline.', text: 'Works with no connection at all.' }
  ]);

  ledger = signal([
    { item: 'Notes stored', value: '128', flag: false },
    { item: 'Text stored', value: '312 KB', flag: false },
    { item: 'Last saved', value: '7 Dec 2026, 09:14', flag: false },
    { item: 'Kept in', value: 'This browser', flag: false },
    { item: 'Sent to a server', value: 'Never', flag: false },
    { item: 'Backup copies', value: 'None', flag: true }
  ]);

  topics = signal([
    {
      id: 'create',
      title: 'Write a new note',
      summary: 'Start from the notes list. The first line becomes the title.',
      steps: [
        'Open Notes and choose New note.',
        'Type plain text. The first line is used as the title in the list.',
        'Leave the editor and the note is saved with the time of writing.',
        'A note you typed nothing into is discarded, not saved to the list.'
      ]
    },
    {
      id: 'read',
      title: 'Read a saved note',
      summary: 'Select any row in the list to see the whole text.',
      steps: [
        'Select the note in the list, or press Enter on it from the keyboard.',
        'The full text opens, exactly as you typed it.',
        'Press Back to notes to return to the list in the same place.'
      ]
    },
    {
      id: 'edit',
      title: 'Change a note',
      summary: 'Editing updates the text and the edited time.',
      steps: [
        'Open the note and change the text.',
        'Save. The edited time is set to now, so the note moves to the top of the list.',
        'Change the first line and the title shown in the list changes with it.'
      ]
    },
    {
      id: 'delete',
      title: 'Delete a note',
      summary: 'Two steps, because there is nothing to restore from.',
      steps: [
        'Open the note you no longer want and choose Delete.',
        'Confirm. The note is removed from this browser straight away.',
        'Cancel at the confirm step and the note is kept, still in the list.'
      ]
    },
    {
      id: 'search',
      title: 'Find a note',
      summary: 'Search is the only way to narrow the list.',
      steps: [
        'Type in the search field above the notes list.',
        'The list narrows as you type and matches any text in the note, not only the title.',
        'When nothing matches you get a short no results message, not a blank page.',
        'Clear the field to get the whole list back.'
      ]
    },
    {
      id: 'order',
      title: 'How the list is ordered',
      summary: 'Most recently edited first, with no folders or tags.',
      steps: [
        'Every save moves a note to the top of the list.',
        'Each row shows the first line and the time it was last edited.',
        'There are no tags, folders, pinning or formatting. Notes are plain text.'
      ]
    },
    {
      id: 'loss',
      title: 'What can erase your notes',
      summary: 'Four ordinary browser actions wipe everything in one go.',
      steps: [
        'Clearing browsing data, cookies or site data for this page.',
        'Private or incognito windows, which forget everything when closed.',
        'A browser set to clear site data every time it quits.',
        'Reinstalling the browser or resetting the device.'
      ]
    },
    {
      id: 'move',
      title: 'Moving to another browser or device',
      summary: 'Notes do not travel, so copy the text out yourself.',
      steps: [
        'Opening this app in another browser or on another device shows an empty list.',
        'To keep anything, open the note, select the text and paste it somewhere you do back up.',
        'There is no export file and no import, because there is no account to attach one to.'
      ]
    }
  ]);

  results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.topics();
    return this.topics().filter((t) => {
      const hay = (t.title + ' ' + t.summary + ' ' + t.steps.join(' ')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  });

  isOpen(id) {
    return this.openId() === id;
  }

  toggle(id) {
    this.openId.set(this.openId() === id ? '' : id);
  }

  clearSearch() {
    this.query.set('');
  }

  setAck(event) {
    this.acknowledged.set(!!(event && event.target && event.target.checked));
  }

  recheck() {
    if (this.storageState() === 'checking') return;
    this.storageState.set('checking');
    const n = this.checks() + 1;
    this.checks.set(n);
    setTimeout(() => {
      if (n % 3 === 0) {
        this.storageState.set('error');
      } else {
        this.lastChecked.set('just now');
        this.storageState.set('ready');
      }
    }, 700);
  }
}
