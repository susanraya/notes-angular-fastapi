# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-001 · approved · source: requirements:technology-stack

Technology stack approved by the product owner for this lightweight MVP; design must use exactly these, no substitutions.

Backend: FastAPI 0.115. Cloud: AWS. Database: PostgreSQL 16. Frontend: Angular 22.

### REQ-SVC-001 · approved · source: requirements:capabilities-in-scope

Baseline services/capabilities included in the delivery scope.

In-scope capabilities: Authentication, Basic Project Structure, Dashboard, CRUD Screens, REST APIs, Database Integration, Basic Documentation.
Conflict note: planning (EPIC-003) states Authentication and REST APIs do not apply to this product -- there are no user accounts to authenticate and no server to call, since all data stays on-device -- and says these two are intentionally not implemented, which conflicts with their inclusion in this baseline capability list. Flagged for human confirmation.

### REQ-SCOPE-001 · approved · source: requirements:scope

Delivery scope is lightweight (requirements version 1), with explicit feature exclusions for this MVP.

Delivery scope: lightweight.
Out of scope -- do not design or build: Tags/categories, rich-text formatting, pinning/favourites.

### REQ-FEAT-001 · approved · source: requirements:notes-list-and-search

Main screen lists all notes as a flat list and supports real-time text search.

- See all notes in a list: main screen shows all saved notes as a single flat list, most-recently-edited first, each row showing a title (from the note's first line) plus a timestamp.
- Empty-state invitation: when there are no saved notes, the main screen shows an empty-state message inviting the user to create their first note.
- Search notes by text: a search field filters the list by typed text; only matching notes are shown; clearing the field restores the full list in most-recently-edited-first order.
- No-results message: when the search term matches no notes, the list shows a clear 'no results' message.

### REQ-FEAT-002 · approved · source: requirements:creating-and-editing-notes

Covers creating, reading, editing, retitling and deleting plain-text notes.

- Create a new note: user can create a new plain-text note and type into it; saved with its text and a created/edited timestamp, and appears in the list.
- Discard empty notes: if the user starts a new note, types no text, and leaves, no empty note is saved.
- Open and read a note: selecting a note from the list opens it and displays its full plain-text content.
- Edit an existing note: user can change the text of an open note and save it; stored content updates and the last-edited timestamp is set to the current time.
- Title from first line: each note's title is derived from its first line; editing a note so its first line changes updates the title shown in the list.
- Delete a note with confirmation: user can delete a note; after confirming, it is removed from storage and the list; cancelling before confirming keeps the note.

### REQ-FEAT-003 · approved · source: requirements:on-device-storage

Notes persist locally across sessions, and the app explains the limits of on-device-only storage.

- Save notes across sessions: notes are written to the browser's local storage so that closing and reopening the app in the same browser on the same device reloads previously saved notes.
- Explain on-device storage limits: the app clearly states that notes are stored only in this browser on this device, are not synced or backed up to any server, and will be lost if browser data is cleared or a different browser or device is used.

### REQ-FEAT-004 · approved · source: requirements:app-shell-and-access

Responsive layout for desktop and mobile, free to use with no sign-up.

- Responsive app layout: on desktop, the notes list, note view/editor and search are laid out usably for a large screen; on mobile, the layout adapts to the smaller screen.
- Free with no sign-up: user can use all features without any payment, subscription, billing or account sign-up prompt.

### REQ-FEAT-005 · approved · source: requirements:help-and-about

A help/about section briefly explains core actions and storage caveats.

- Basic help content: a help or about section gives a brief explanation of how to create, edit, delete and search notes, and notes the on-device storage caveats.

### NFR-001 · approved · source: requirements:NFR-001

Performance: search filtering must be real-time.

As the user types in the search field, the notes list updates in real time to show only matching notes; clearing the field immediately restores the full list.

### NFR-002 · approved · source: requirements:NFR-002

Scalability: must stay usable with up to a few thousand notes on one device.

Target: up to a few thousand notes on one device, with no noticeable slowdown while browsing or searching, for a single user.

### NFR-003 · approved · source: requirements:NFR-003

Privacy: notes stay only on the device, never sent to a server.

All notes are kept in the browser's local storage on the one device; no note content is sent to or stored on any server, keeping notes private to the person using that browser.

### NFR-004 · approved · source: requirements:NFR-004

Usability: layout must adapt to mobile screens without horizontal scrolling.

On a mobile browser the layout adapts to the smaller screen and stays usable without horizontal scrolling.

### NFR-005 · approved · source: requirements:NFR-005

Compatibility: runs as a responsive web app on both desktop and mobile browsers.

The app runs as a responsive web application that works on both desktop and mobile browsers, with no native app required.

### NFR-006 · approved · source: requirements:NFR-006

Availability: no backup or sync of notes -- accepted risk.

Notes are not synced or backed up to any server, so they are lost if browser data is cleared or a different browser or device is used; this limitation is accepted and made clear to the user.

### NFR-007 · approved · source: requirements:NFR-007

Security: no accounts or login -- accepted risk, intentional.

There are no user accounts and no authentication; because all data stays on-device for a single anonymous user, sign-in and account security are intentionally not implemented.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-07

**Capabilities in scope:** Authentication, Basic Project Structure, Dashboard, CRUD Screens, REST APIs, Database Integration, Basic Documentation

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | — |
| cloud | AWS | — |
| database | PostgreSQL | — |
| frontend | Angular | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Note Creation, Editing and Deletion (CRUD)

The core ability for the single, anonymous user to create, view, edit and delete plain-text notes. Notes are plain text only — no tags, categories, rich-text formatting or pinning (explicitly out of scope at this MVP). A note's title is derived from its first line; a timestamp is maintained for ordering.

### US-001: Create a new note

**Priority:** critical

> As a personal notes user, I want to create a new plain-text note, so that I can capture a thought or piece of information for later.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the notes app | I choose to create a new note and type plain text into it | a new note is saved with my text and a created/edited timestamp, and it appears in the notes list |
| AC-002 | I start a new note and type nothing | I leave the note without entering any text | no empty note is persisted to the list |

### US-002: View a note

**Priority:** critical

> As a personal notes user, I want to open and read the full text of a note, so that I can read back what I previously saved.

| ID | Given | When | Then |
|---|---|---|---|
| AC-003 | I have at least one saved note | I select that note from the list | the full plain-text content of the note is displayed |

### US-003: Edit an existing note

**Priority:** critical

> As a personal notes user, I want to change the text of an existing note, so that I can keep my notes up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have opened an existing note | I change its text and save | the note's stored content is updated and its last-edited timestamp is set to the current time |
| AC-005 | I edit a note so its first line changes | I save the edit | the title shown for the note in the list reflects the new first line |

### US-004: Delete a note

**Priority:** high

> As a personal notes user, I want to delete a note I no longer need, so that my list stays free of notes I don't want.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I have an existing note | I delete it and confirm the deletion | the note is removed from storage and no longer appears in the list |
| AC-007 | I trigger a delete action | I cancel before confirming | the note is retained and still appears in the list |

## EPIC-002: Notes List and Search (Dashboard)

The main screen (dashboard) showing all notes as a single flat list and letting the user narrow it by text search. ASSUMPTION: the list is ordered most-recently-edited first; each row shows a title derived from the note's first line plus a timestamp; search filters the list in real time by matching note text. Search is the only organising/finding mechanism — no tags, categories or pinning.

### US-005: See all notes in a single flat list

**Priority:** critical

> As a personal notes user, I want to see all my notes in one list on the main screen, so that I have a single place to browse everything I've saved.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I have saved notes | I open the app's main screen | all my notes appear in a single flat list ordered most-recently-edited first, each showing a title derived from the first line plus a timestamp |
| AC-009 | I have no saved notes | I open the main screen | an empty-state message is shown inviting me to create my first note |

### US-006: Search notes by text

**Priority:** high

> As a personal notes user, I want to filter my notes by typing search text, so that I can quickly find a note among potentially a few thousand.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I have multiple notes | I type text into the search field | the list updates in real time to show only notes whose text matches, and non-matching notes are hidden |
| AC-011 | I have an active search term | I clear the search field | the full list of notes is shown again in most-recently-edited-first order |
| AC-012 | my search term matches no notes | the list is filtered | a clear 'no results' message is shown |

## EPIC-003: On-Device Note Storage (Database Integration)

Notes are persisted using client-side browser storage (e.g. IndexedDB/localStorage) on the one device/browser. ASSUMPTION: there is no server-side storage or backup; no login or user accounts; clearing browser data or switching browser/device loses the notes. ASSUMPTION: Authentication and REST API capabilities from the baseline scope do not apply to this product — there are no accounts to authenticate and no server to call, since all data stays on-device; they are therefore intentionally not implemented. The app is designed for personal scale (up to a few thousand notes), a single user and no concurrent access.

### US-007: Persist notes across sessions on the same browser

**Priority:** critical

> As a personal notes user, I want my notes to be saved on this device and still be there when I return, so that I don't lose my notes when I close and reopen the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-013 | I have created notes in this browser | I close the app and reopen it in the same browser on the same device | my previously saved notes are loaded from client-side browser storage and shown in the list |
| AC-014 | notes are stored locally in the browser | the data is persisted | it is written to client-side browser storage with no data sent to or stored on any server |

### US-008: Understand the on-device, no-sync nature of storage

**Priority:** medium

> As a personal notes user, I want to be told clearly that notes live only on this device and are not backed up, so that I understand my notes can be lost and set my expectations accordingly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I am using the app | I view the app's information or help content | it clearly states that notes are stored only in this browser on this device, are not synced or backed up to any server, and will be lost if browser data is cleared or a different browser/device is used |

## EPIC-004: Responsive Web App Shell (Basic Project Structure)

The app is delivered as a free, responsive web application usable on both desktop and mobile browsers. ASSUMPTION: no native iOS/Android or desktop app; the app is free with no payments, subscriptions or billing of any kind.

### US-009: Use the app on desktop and mobile browsers

**Priority:** high

> As a personal notes user, I want the app to adapt to my screen size, so that I can use it comfortably on both my computer and my phone.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I open the app on a desktop browser | the main screen loads | the notes list, note view/editor and search are laid out usably for a large screen |
| AC-017 | I open the app on a mobile browser | the main screen loads | the layout adapts to the smaller screen and remains usable without horizontal scrolling |

### US-010: Access the app free of charge

**Priority:** medium

> As a personal notes user, I want to use the app without any payment, so that I can keep my notes without cost or sign-up.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I open the app for the first time | I start creating and viewing notes | I am able to use all features without any payment, subscription, billing or account sign-up prompt |

## EPIC-005: Basic Documentation

Lightweight end-user documentation/help explaining what the app does and its on-device storage limitations, appropriate to a Lightweight MVP.

### US-011: Read basic help about using the app

**Priority:** low

> As a personal notes user, I want brief documentation on how to use the app and its limits, so that I know how to create, find and manage notes and understand the storage caveats.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I am using the app | I open the help or about section | I can read a brief explanation of how to create, edit, delete and search notes, and that notes are stored only on this device/browser with no backup or sync |
<!-- sdlc:auto:end epics -->
