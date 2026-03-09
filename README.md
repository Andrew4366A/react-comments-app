# Comments App

A React app for adding, viewing, liking, and deleting comments. Comments are persisted in the browser using `localStorage`, so they survive page refreshes.

## Features

- **Add comments** — Enter your name and comment; both fields are required.
- **Validation** — Submitting with an empty name or comment shows: *"Please enter your name and comment"*.
- **Like / unlike** — Toggle a like on any comment.
- **Delete** — Remove a comment.
- **Persistence** — All comments (including like state) are saved to `localStorage` and restored on load.
- **Relative time** — Each comment shows how long ago it was posted (e.g. "5 minutes ago") using `date-fns`.

## Tech Stack

- **React 17** (Create React App)
- **date-fns** — relative time formatting
- **uuid** — unique IDs for comments

## Project Structure

```
src/
├── App.js                 # Root component, renders Comments
├── App.css
├── index.js               # Entry point, mounts App to #root
├── components/
│   ├── Comments/          # Main comments container (state, form, list)
│   │   ├── index.js
│   │   └── index.css
│   └── CommentItem/       # Single comment (name, text, like, delete)
│       ├── index.js
│       └── index.css
public/
└── index.html
```

## Getting Started

### Prerequisites

- Node.js (v10.13+, 12, 14, or 15)
- npm (v6+)

### Install and run

```bash
# Install dependencies
npm install

# Start the development server (opens at http://localhost:3000)
npm start
```

### Other scripts

| Command        | Description                    |
|----------------|--------------------------------|
| `npm run build`| Production build in `build/`   |
| `npm test`     | Run tests                      |
| `npm run lint` | Run ESLint                     |
| `npm run lint:fix` | ESLint with auto-fix       |
| `npm run format`| Prettier on `src/`             |
| `npm run run-all` | Run tests and lint in parallel |

## Data Storage

Comments are stored in `localStorage` under the key `"comments"`. Each item includes:

- `id`, `name`, `comment`, `date`, `isLiked`, `initialClassName`

The app loads this data in `componentDidMount` and writes it in `componentDidUpdate` whenever the comment list changes.

## License

Private project.
