# rolimeggison.com

Personal website of Roli Meggison, Senior Business Analyst. Plain HTML and CSS, hosted on GitHub Pages (custom domain in `CNAME`).

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | Story, experience, credentials, skills, interests |
| `impact.html` | Social impact and community work |
| `blog/index.html` | Blog list |
| `contact.html` | Contact details |
| `404.html` | Page-not-found page |

Shared styles are in `css/site.css`; the small script in `js/site.js` fills in social links and the footer year.

## Common updates

- **Social links:** edit the LinkedIn address at the top of `js/site.js`. A link left empty is hidden everywhere.
- **Headshot:** add the photo as `images/roli-headshot.jpg`, then in `about.html` replace `<span class="mono" aria-hidden="true">RM</span>` with `<img src="images/roli-headshot.jpg" alt="Roli Meggison">`.
- **New blog post:** copy `blog/post-template.html`, rename it (for example `blog/my-first-post.html`), replace the title, date and text, and remove the `noindex` line. Then add a link to it in `blog/index.html` (the comment there shows the format) and delete the "First posts coming soon" block.
