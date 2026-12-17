# Renew Medical Group

[View the GitHub Pages site](https://talmagejsharp.github.io/renew-medical-group/)

A static rebuild of renewmedicalgroup.com. The site uses HTML, CSS and a small Node.js build with no npm dependencies. The navigation menu is the only browser JavaScript.

## Local development

Use Node.js 20 or later. Run `npm test` to generate the site and check every local link, anchor, stylesheet, font and image reference. Run `python3 -m http.server 4173 --directory dist` to view it at http://localhost:4173/. Run `npm test` again after editing.

## Editing

- Change a service, location, team biography or policy in `content/pages/<slug>.html`. The filename determines the public URL.
- Edit the homepage in `src/home.js`, contact forms in `src/contact.js` and shared navigation and footer in `src/chrome.js`.
- To add a post, copy a file in `content/posts/`, change its filename, title, metadata and article, then run the checks. Use an ISO publication date and two existing post slugs separated by a space for related links. The optional listed value controls ordering when it differs from publication order. The blog template is in `src/blog.js`.
- Edit CSS and the mobile menu script in `public/`. Photos, logos and fonts live in `public/images/` and `public/fonts/`. The font licenses are included.
- Use root-relative links with a trailing slash for local pages. The build rewrites paths to work under the GitHub repository prefix. Never edit generated files in `dist/`.

GitHub Actions runs the checks and publishes the generated site on each push to main.

## Forms and cutover

Contact forms submit directly to the existing Gravity Forms handler on renewmedicalgroup.com. The static site has no submission storage or email service. If the original form changes, update its field names and public validation data in `src/contact.js`. AfterCare+ membership enrollment continues on the original website, including payment and billing details.

Keep the original form endpoints available until you have a replacement. Before moving the production domain, move those endpoints to a separate host or replace them and test delivery with authorized test data. Do not redirect the production domain to this static build while the handlers still use that domain.
