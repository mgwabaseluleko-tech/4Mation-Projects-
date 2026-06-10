4MATION PROJECTS — CUSTOM WEBSITE BUILD
=======================================
A fully custom, hand-coded rebuild of 4mationprojects.co.za
(no WordPress, no theme, no plugins — pure HTML/CSS/JS).

PAGES
  index.html      Home (hero, services, about, stats, featured work, CTA)
  about.html      Company, mission, core values, director, team values
  services.html   All 6 services, why-us, build process
  projects.html   Filterable photo gallery with lightbox (real project photos)
  contact.html    Contact details, enquiry form, Google map, profile download

DEPLOY TO CPANEL
  1. Zip this folder's contents (not the folder itself).
  2. cPanel > File Manager > public_html > Upload > Extract.
  3. Done — no PHP or database required.

CONTACT FORM
  The form posts to FormSubmit (free) and delivers to
  info@4mationprojects.co.za. The FIRST submission triggers a
  one-time activation email to that inbox — click the link in it
  once and the form is live. To change the destination address,
  edit the form "action" URL in contact.html.

EDITING
  - Colours/fonts: css/style.css (top :root block).
  - Phone numbers / email / address appear in the header, footer
    and contact page — search-and-replace across the .html files.
  - Gallery photos live in assets/img/ (gal-01 … gal-12, proj-*).
    Add a new <figure class="gitem"> block in projects.html to
    add a photo.

Built by Umphalambe Projects (Pty) Ltd — umphalambe.co.za
