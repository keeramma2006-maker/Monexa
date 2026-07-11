# AGENTS.md — Agent instructions for this workspace

Purpose: give AI coding agents concise, actionable guidance to run and test the web app locally (focused on "live server"). Keep this file minimal — link to other docs when needed.

What this project is
- Small static web app with entry point `index.html` (root of workspace).

How to run a live development server (preferred)
- VS Code Live Server extension: open `index.html` in the editor and click "Go Live". This serves the workspace root and auto-reloads on file save.

CLI alternatives (use if Live Server is unavailable)
- Python 3 (built-in):

  python -m http.server 5500

  Then open http://127.0.0.1:5500 in your browser.

- Node (one-time via npx):

  npx http-server -c-1 . -p 5500

  Then open http://127.0.0.1:5500.

Notes & common pitfalls
- Do not open files via `file://` in the browser; use a server to avoid relative-path and CORS issues.
- If port 5500 is in use, pick another ephemeral port (e.g., 3000) and update the URL accordingly.
- Windows firewall may prompt on first run; allow the server or pick a different port.

Agent behavior guidelines
- When asked to run or preview the app, prefer the VS Code Live Server workflow (fastest, auto-reload).
- If asked to reproduce a bug locally and the user cannot use Live Server, use the Python server command above and report the exact URL and port used.
- When editing files for browser issues, note whether the change requires a server restart (static asset changes usually do not).

When to update this file
- If you add a build step, frameworks, or tests, add a short section here linking to the relevant README or docs.

Feedback
- Tell me if you want a `tasks.json` or a reusable npm script added for starting the server automatically.
