# Camden Town Shed Website

Static website for **Camden Town Shed**, built with [Eleventy (11ty)](https://www.11ty.dev/) and designed so **content** is completely separated from **style, colours, typography, and logos**.

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

This starts a local live-reloading preview server (typically at `http://localhost:8080`).

To build the production static site into `_site/`:

```bash
npm run build
```

---

## Project Architecture: Content vs. Style Separation

| Concern | Where it lives | Notes |
| :--- | :--- | :--- |
| **Pages** | `src/content/pages/*.md` | Defines top-level routes: About Us (`/`), Gallery (`/gallery/`), Our Story (`/our-story/`), Donations (`/donations/`), and Contact (`/contact/`). |
| **Section Content** | `src/content/sections/*.md` | Plain Markdown files + clean YAML frontmatter (`pageGroup` + `order`). No styling or colours here. |
| **Site Details & Nav** | `src/_data/site.json` | Charity number, contact emails/phone, social URLs, and navigation links. |
| **Colours, Fonts & Logo** | `src/_data/theme.json` | Single source of truth for palette tokens, font stacks, photo filters, border radius, and active logo. |
| **Generated CSS Tokens** | `src/assets/css/tokens.njk` | Automatically compiles `theme.json` into `/assets/css/tokens.css` (`:root` CSS custom properties). |
| **Responsive Layout CSS** | `src/assets/css/main.css` | Mobile-first responsive stylesheet referencing only `--color-*`, `--font-*`, and `--radius-*` variables. |
| **Photos & Logos** | `src/assets/images/` & `src/assets/logos/` | Full-colour workshop photos plus all 6 SVG logo concepts and the legacy logo. |

### Changing Colours, Fonts, or Logo

Edit `src/_data/theme.json`:

- **Switch from the typographic wordmark to an SVG logo:**
  Set `"mode": "image"` under `"logo"` and set `"src"` to any logo in `/assets/logos/`:
  - `/assets/logos/01-maiden-lane-rotunda.svg`
  - `/assets/logos/02-cantilever-grid.svg`
  - `/assets/logos/03-wood-and-clay.svg`
  - `/assets/logos/04-aboard-wayfinding.svg`
  - `/assets/logos/05-skylight-crest.svg`
  - `/assets/logos/06-cts-monogram.svg`
  - `/assets/logos/logo-cts-legacy.png`
- **Introduce brand colours later:**
  Update the hex values under `"colors"` (for example, changing `"accent"` from `"#111111"` to `"#1F4E3D"` or `"#C85A32"`).

---

## Publishing Automatically via GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site automatically whenever a commit or pull request is merged into `main`.

### One-time GitHub Repository Setup

1. Create a new repository on GitHub and push `main`:
   ```bash
   git remote add origin git@github.com:<your-org-or-user>/<repo-name>.git
   git add .
   git commit -m "Initial Camden Town Shed website"
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.

From then on, every merge or push to `main` automatically builds Eleventy and deploys to GitHub Pages (working seamlessly both on `https://<user>.github.io/<repo>/` and on a custom domain such as `www.camdentownshed.org`).
