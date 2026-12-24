# OpenClassroom Planner

A small, responsive classroom task planner that runs entirely in the browser. Add tasks, assign a category and due date, search, filter, mark work complete, and remove tasks.

## Features
- Add classroom tasks with optional due dates
- Categories for classwork, homework, planning, and reminders
- Search and filter tasks
- Mark tasks complete or delete them
- Automatically saves data in the browser's local storage
- Responsive layout and accessible form labels
- No application framework or backend required

## Run locally
1. Clone or download this repository.
2. Open `index.html` in a modern browser, or run a local server:
   ```bash
   python -m http.server 8000
   ```
3. Visit <http://localhost:8000>.

## Development checks
Requires Node.js 20 or newer.

```bash
npm run check
npm test
```

GitHub Actions runs the same checks for pushes and pull requests targeting `main`.

## Privacy
Tasks are stored in the browser's local storage on the device where the app is used. The project does not send task data to a server. Clearing browser storage will remove saved tasks.

## Project structure
- `index.html` — page structure and form controls
- `styles.css` — responsive styles
- `app.js` — task state, rendering, and local persistence
- `tests/` — smoke tests
- `.github/` — CI workflow and contribution templates

## Contributing
Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [ARCHITECTURE.md](ARCHITECTURE.md) before making a change.

## License
Released under the MIT License. See [LICENSE](LICENSE).
