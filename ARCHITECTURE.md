# Architecture

OpenClassroom Planner is a static, dependency-free web application.

## Runtime
- `index.html` defines the semantic page structure and form controls.
- `styles.css` provides the responsive visual system.
- `app.js` manages task state, rendering, filtering, and browser local storage.
- `tests/smoke.test.js` checks key markup and expected application capabilities.
- GitHub Actions runs JavaScript syntax validation and smoke tests on pushes and pull requests to `main`.

## Data flow
1. The browser loads tasks from the `openclassroom-planner.tasks.v1` local-storage key.
2. User actions update the in-memory task array.
3. The updated array is saved to local storage.
4. The interface is re-rendered from the current state.

## Current limitations
- Data is local to one browser profile and is not synchronized between devices.
- There are no user accounts, server database, classroom sharing, or backup service.
- Clearing browser storage removes saved tasks.

These limitations are intentional for the initial lightweight version.
