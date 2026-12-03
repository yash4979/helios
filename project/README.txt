HELIOS SOLUTIONS - Solar Proposal Page

FILES
- index.html: page structure
- styles.css: responsive design
- script.js: JSON loading and two-page PDF export
- data.json: editable proposal details
- solar-cover.jpg: high-resolution local solar hero image

HOW TO RUN
Because the page loads data.json with fetch(), run it through a local server:
1. Open this folder in VS Code.
2. Install/use the Live Server extension.
3. Right-click index.html > Open with Live Server.

EDITING
Edit data.json to update customer, capacity, item specifications, prices, terms and contact details.
The Download Proposal PDF button exports the proposal as a two-page A4 PDF.
Page 1 is the cover with the solar overview and customer details.
Page 2 contains the included components, pricing, warranty coverage and additional terms.
Both pages have a company header and footer and export edge-to-edge on a white page.
The PDF export libraries are loaded from a CDN, so internet access is required for PDF export.
