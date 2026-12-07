# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core ability for the single anonymous user to create, view, edit and delete plain-text notes.

Notes are plain text only -- no tags, categories, rich-text formatting or pinning (out of scope at this MVP). A note's title is derived from its first line; a timestamp is maintained for ordering.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Main screen (dashboard) shows all notes as a single flat list and lets the user narrow it by text search.

Assumption: list is ordered most-recently-edited first; each row shows a title derived from the note's first line plus a timestamp; search filters the list in real time by matching note text. Search is the only organising/finding mechanism -- no tags, categories or pinning.

**Related:** US-005, US-006

### EPIC-003 · approved · source: planning:EPIC-003

Notes are persisted using client-side browser storage on the one device/browser, with no server-side storage.

Assumption: no server-side storage or backup; no login or user accounts; clearing browser data or switching browser/device loses the notes. Assumption: Authentication and REST API capabilities from the baseline scope do not apply to this product -- there are no accounts to authenticate and no server to call, since all data stays on-device; they are therefore intentionally not implemented. Designed for personal scale (up to a few thousand notes), a single user, and no concurrent access.

**Related:** US-007, US-008

### EPIC-004 · approved · source: planning:EPIC-004

App is delivered as a free, responsive web application usable on both desktop and mobile browsers.

Assumption: no native iOS/Android or desktop app; the app is free with no payments, subscriptions or billing of any kind.

**Related:** US-009, US-010

### EPIC-005 · approved · source: planning:EPIC-005

Lightweight end-user documentation/help explaining what the app does and its on-device storage limitations.

Appropriate to a Lightweight MVP delivery scope.

**Related:** US-011
<!-- sdlc:auto:end narrative -->
