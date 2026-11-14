# Source assets (not deployed)

These live outside `public/` on purpose.

`next.config.js` uses `output: 'export'`, which copies everything in
`public/` into the build — so anything parked there ships with the site
and is fetchable at a direct URL, whether or not a page links to it.

While the portfolio is being rebuilt, these are source material rather
than site content. Move a file into `public/images/` when the new site
actually references it.
