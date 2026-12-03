HELIOS SOLUTIONS - Solar Proposal Page

FILES
- index.html: page structure
- styles.css: responsive design
- script.js: JSON loading and high-resolution PNG export
- data.json: editable proposal details
- solar-rooftop-hero.png: local rooftop hero image

HOW TO RUN
Because the page loads data.json with fetch(), run it through a local server:
1. Open this folder in VS Code.
2. Install/use the Live Server extension.
3. Right-click index.html > Open with Live Server.

EDITING
Edit data.json to update customer, capacity, item specifications, prices, terms and contact details.
The Download Proposal button exports the proposal area as a high-resolution PNG (3x scale).
The export library is loaded from a CDN, so internet access is required for PNG export.
