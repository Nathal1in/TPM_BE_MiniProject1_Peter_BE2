# Campus Lost & Found
A simple English website for reporting lost and found items on campus.

## How to run
Open the project folder in VS Code and run index.html using Live Server.

## Features
Add, edit and delete reports in a table. The form validates text, quantity, status and email. Saving and deleting use a simulated asynchronous request.

## Structure
- index.html: form and table
- css/style.css: basic styling
- src/data/state.js: in-memory data and array methods
- src/utils/helpers.js: validation
- src/utils/asyncSim.js: Promise and timer
- src/ui/render.js: safe DOM rendering
- src/app.js: event handlers

Data resets when the page is refreshed. No database or email delivery is connected. Use fictional email addresses for demonstrations.
