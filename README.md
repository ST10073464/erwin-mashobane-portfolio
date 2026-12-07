# Matsopola Erwin — Developer Journey

A responsive portfolio about my experience, studies, software projects and growth toward full-stack development.

## Pages
- `index.html` — Developer journey, skills, projects and Experience gallery.
- `studio.html` — Projects I have built or tested, plus LifeSync which is currently in development and testing.

## Technology stack
This portfolio is built with HTML5, CSS3 and vanilla JavaScript. Firebase Hosting serves the static pages, and the homepage loads the Firebase JavaScript SDK for Analytics.

## Tests
Run the browser end-to-end suite with `npm test` (Playwright downloads Chromium once with `npx playwright install chromium`). The suite covers main and Studio content, navigation, project links, CV delivery, chatbot answers and controls, session history, back-to-top visibility, responsive overflow, and the legacy Studio redirect. Run focused answer tests with `npm run test:unit`.

## Local preview
Open `index.html` with VS Code Live Server or another local HTTP server.

## Firebase Hosting
This static site is configured for the Firebase project `matsopola-developer-journey`. With Firebase CLI installed and authenticated, deploy from this folder with `firebase deploy --only hosting`.

The old `freelance.html` URL redirects to `studio.html` for existing links.