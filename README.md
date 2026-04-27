# Bun Code Playground

A lightweight in-browser code playground built with Bun and Monaco Editor. The frontend provides a VS Code-like editing experience in the browser, while the backend receives user code, executes it in an isolated Bun child process, and returns the captured output to the UI.

This project is intentionally small, but it already includes the key pieces needed for a browser-based IDE foundation: process isolation, execution time limits, error reporting, and output capture. Code is passed to the runner over stdin instead of command-line arguments to reduce injection risk and keep the execution flow predictable.

## Features

- Monaco-based browser editor with a simple run workflow
- Bun backend server that serves the UI and handles execution requests
- Child-process execution so user code does not run in the main server process
- Captured stdout output, including `console.log(...)`
- Error reporting returned to the frontend
- Execution timeout to stop long-running or infinite-loop code
- Input passed through stdin instead of CLI arguments
- Minimal structure that can be extended into a more secure sandbox later

## How It Works

1. The browser loads the Monaco editor from `public/index.html`.
2. Clicking **Run Code** sends the current editor contents to `POST /run`.
3. The Bun server in `src/server.ts` spawns a separate Bun process.
4. The runner in `src/runner.ts` reads the code from stdin and executes it.
5. Stdout and stderr are captured and sent back to the frontend.
6. If execution exceeds the timeout, the child process is killed and a timeout error is returned.

## Project Structure

```text
.
|-- public/
|   `-- index.html
|-- src/
|   |-- runner.ts
|   `-- server.ts
|-- package.json
|-- README.md
`-- tsconfig.json
```

## Prerequisites

- [Bun](https://bun.com) installed locally

## Install

```bash
bun install
```

## Run

Start the development server:

```bash
bun run dev
```

Then open:

```text
http://localhost:3000
```

## Usage

1. Start the server with `bun run dev`.
2. Open `http://localhost:3000` in your browser.
3. Write or edit code in the Monaco editor.
4. Click **Run Code**.
5. Review output or errors in the console panel.

## Notes

- The current editor starts in JavaScript mode, but the overall structure is ready for broader JavaScript/TypeScript playground improvements.
- This is an early safety model, not a hardened sandbox. Child-process isolation and timeouts help, but production-grade execution would require stronger sandboxing and resource controls.
