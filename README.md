# Matsopola Erwin — Developer Journey

A responsive portfolio about my experience, studies, software projects and growth toward full-stack development.

## Pages
- `index.html` — Developer journey, skills, projects and Experience gallery.
- `studio.html` — Projects I have built or tested, plus LifeSync which is currently in development and testing.

## Technology stack
This portfolio is built with HTML5, CSS3 and vanilla JavaScript. Firebase Hosting serves the static pages, and the homepage loads the Firebase JavaScript SDK for Analytics.

## Tests
Run the built-in Node.js test suite with `npm test`. It checks chatbot answer matching, page-specific prompts, script loading order and session-only chat history. No third-party test dependencies are required.

## Local preview
Open `index.html` with VS Code Live Server or another local HTTP server.

## Firebase Hosting
This static site is configured for the Firebase project `matsopola-developer-journey`. With Firebase CLI installed and authenticated, deploy from this folder with `firebase deploy --only hosting`.

The old `freelance.html` URL redirects to `studio.html` for existing links.