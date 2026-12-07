# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core ability for the single anonymous user to create, view, edit and delete plain-text notes.

Notes are plain text only -- no tags, categories, rich-text formatting or pinning (explicitly out of scope at MVP). A note's title is derived from its first line; a timestamp is maintained for ordering.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Main dashboard screen showing all notes as a single flat list, narrowable by real-time text search.

Assumption: list is ordered most-recently-edited first; each row shows a title derived from the note's first line plus a timestamp; search filters the list in real time by matching note text. Search is the only organising/finding mechanism -- no tags, categories or pinning.

**Related:** US-005, US-006

### EPIC-003 · approved · source: planning:EPIC-003

Notes are persisted using client-side browser storage (e.g. IndexedDB/localStorage) on a single device/browser, with no server-side component.

Assumption: no server-side storage or backup; no login or user accounts; clearing browser data or switching browser/device loses the notes. Assumption: Authentication and REST API capabilities from the baseline scope do not apply, since all data stays on-device -- intentionally not implemented. Designed for personal scale (up to a few thousand notes), single user, no concurrent access.

**Related:** US-007, US-008

### EPIC-004 · approved · source: planning:EPIC-004

The app is delivered as a free, responsive web application usable on both desktop and mobile browsers.

Assumption: no native iOS/Android or desktop app; the app is free with no payments, subscriptions or billing of any kind.

**Related:** US-009, US-010

### EPIC-005 · approved · source: planning:EPIC-005

Lightweight end-user documentation/help explaining what the app does and its on-device storage limitations.

Scoped as appropriate to a Lightweight MVP -- brief help content rather than full documentation.

**Related:** US-011

### SPRINT-1 · approved · source: planning:Sprint 1

First sprint: stand up the responsive app shell and on-device storage layer, and deliver note creation/viewing plus baseline help and storage-disclosure content.

Capacity: 20 points. Items whose descriptions match this sprint's stated goal: US-009 Use the app on desktop and mobile browsers (5pts, frontend-agent), US-010 Access the app free of charge (1pt, frontend-agent), US-007 Persist notes across sessions on the same browser (5pts, frontend-agent), US-008 Understand the on-device, no-sync nature of storage (1pt, frontend-agent), US-001 Create a new note (3pts, frontend-agent), US-002 View a note (2pts, frontend-agent), US-011 Read basic help about using the app (2pts, frontend-agent). Sum of matched points: 19 of 20 capacity. Sprint-to-item assignment is inferred from the sprint goal text, as the plan input does not tag each item with an explicit sprint number.

**Related:** EPIC-004, US-009, US-010, EPIC-003, US-007, US-008, US-001, US-002, EPIC-005, US-011

### SPRINT-2 · approved · source: planning:Sprint 2

Second sprint: complete note editing, deletion, the full notes list with empty state, and real-time search.

Capacity: 20 points. Items whose descriptions match this sprint's stated goal: US-003 Edit an existing note (3pts, frontend-agent), US-004 Delete a note (3pts, frontend-agent), US-005 See all notes in a single flat list (5pts, frontend-agent), US-006 Search notes by text (5pts, frontend-agent). Sum of matched points: 16 of 20 capacity. Sprint-to-item assignment is inferred from the sprint goal text, as the plan input does not tag each item with an explicit sprint number.

**Related:** US-003, US-004, EPIC-002, US-005, US-006
<!-- sdlc:auto:end narrative -->
