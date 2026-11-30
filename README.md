# Happy Shema

A single-page site for Happy Shema, a London-based MSc Management & Artificial Intelligence graduate. It is written for recruiters and hiring managers: AI strategy, digital roadmaps, and business cases.

The site is static. `index.html`, `styles.css`, `script.js`, `fonts/`, and `assets/` are served as they are. There is no build step.

## Preview locally

From this folder, open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 4173
```

Then visit http://127.0.0.1:4173

Paths are relative, so the page works from the repository root both as a file and on a host.

## Publish on GitHub Pages

1. Push this project to a GitHub repository.
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the branch you want to publish (usually `main`) and the folder **`/ (root)`**.
5. Save.

GitHub publishes a project site at `https://<username>.github.io/<repository>/`. A repository named `<username>.github.io` is published at `https://<username>.github.io/`.

A `.nojekyll` file is included so GitHub Pages does not run the files through Jekyll.

After the site is live, you can set the social preview image to an absolute URL by updating `og:image` and `twitter:image` in `index.html` to `https://<your-domain>/assets/linkedin-graduation-post.jpg`.

## Photos

Place the two photographs in `assets/`:

- `assets/linkedin-photo-200.jpg` — small headshot, used only as a round avatar
- `assets/linkedin-graduation-post.jpg` — graduation photograph, used as the hero image

If either file is missing, the page hides that image and keeps the layout intact.

## Fonts

[Inter](https://github.com/rsms/inter) and [Newsreader](https://github.com/productiontype/Newsreader) are included under the SIL Open Font License. The license texts are in `fonts/`.
