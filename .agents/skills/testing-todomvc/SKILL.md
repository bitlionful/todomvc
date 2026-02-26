# Testing TodoMVC App

## Overview
This skill covers how to set up and test the TodoMVC application locally. The repo contains multiple framework implementations of the same TODO app (React, Vue, Angular, Backbone, etc.).

## Setup

### Install Dependencies
```bash
cd /home/ubuntu/repos/todomvc
npm install --ignore-scripts
```
Note: `npm install` without `--ignore-scripts` may fail due to legacy phantomjs post-install scripts. Using `--ignore-scripts` installs the core dependencies (express, serve-favicon) needed to run the server.

### Start the Server
```bash
node -e "const app = require('./server.js'); app.listen(8080, () => console.log('Server running on port 8080'));"
```
The server serves static files from the repo root. Each framework example is accessible at:
- React: `http://localhost:8080/examples/react/dist/`
- Vue: `http://localhost:8080/examples/vue/dist/`
- Angular: `http://localhost:8080/examples/angular/dist/browser/`
- Backbone: `http://localhost:8080/examples/backbone/dist/`
- And many more (see `index.html` for the full list)

## Key Testing Details

### Adding a TODO Item
- There is **NO "Add" button** in the standard TodoMVC UI
- TODOs are added by typing in the input field (placeholder: "What needs to be done?") and pressing **Enter**
- The input requires a **minimum of 2 characters** to submit (see `input.jsx:31`)
- After submission, the input field is automatically cleared
- The item count footer updates automatically (e.g., "1 item left!", "2 items left!")

### Input Field Identification
- CSS class: `new-todo`
- ID: `todo-input`
- data-testid: `text-input`
- Placeholder text: "What needs to be done?"

### Other TODO Operations
- **Toggle complete**: Click the circle checkbox next to a TODO item
- **Delete**: Hover over a TODO item and click the X button that appears
- **Edit**: Double-click on a TODO item text
- **Toggle all**: Click the down-arrow chevron next to the input field
- **Clear completed**: Click the "Clear completed" button in the footer
- **Filter**: Use "All", "Active", "Completed" links in the footer

## Common Pitfalls
- Users may expect an "Add" button, but the app uses Enter key submission only
- Some framework examples may not have pre-built `dist` folders and may need to be built first
- The server uses express static file serving; no API endpoints exist (all data is client-side only)

## Devin Secrets Needed
No secrets are required for testing this application.
