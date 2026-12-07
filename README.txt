Tanweel Oman Website
====================

Project description
-------------------
Tanweel Oman is a static, responsive website introducing the Taxi service as
the main service and Delivery as a secondary service. It is built with HTML,
CSS, and JavaScript without a framework.

Website pages
-------------
index.html
    Home page with an introduction and service overview.

services.html
    Details the Taxi and Delivery services.

how-it-works.html
    Explains the three steps for using a Tanweel service.

contact.html
    Provides contact information placeholders and a contact enquiry form.

Shared assets
-------------
styles.css
    The shared stylesheet for the site design and responsive layouts.

script.js
    The shared JavaScript file for the contact form demonstration.

Both files are in the project root alongside the four HTML pages.

Opening the website locally
----------------------------
Option 1: Open index.html in a web browser.

Option 2: Run a local static web server:
1. Open a terminal in the project folder.
2. Run: python3 -m http.server 8000
3. Visit http://localhost:8000/ in a web browser.
4. Stop the server with Ctrl+C in the terminal.

The website has no package installation or build step.

Contact form notice
-------------------
The contact form is a front-end demonstration. Submitting a valid form shows
a confirmation message and resets the fields, but does not send or store
enquiries. The project does not include a backend.
