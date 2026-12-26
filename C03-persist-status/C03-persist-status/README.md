# C03

Run: `npm install` then `npm run dev`

## Tests (manual, using the mock server)
- Success: click "Review". All task checkboxes are disabled for 1 second ("Saving..."),
  then Review becomes done and the counts change from 2/1/3 to 1/2/3 (open/done/total).
- Failure: click "Deploy". The server returns 500, an error appears,
  Deploy stays open, counts do not change, and checkboxes are enabled again.

## Assumptions
- A 2xx response returns the full task: {id, title, status}.
- No other UI writes happen during a save.
- "Show open only" stays usable while saving, as it is not a task action.
- mockServer.js is for the demo only.
