# Night Sky Journey Astrophotography Portfolio Template

<div align="center">

![Astro](https://img.shields.io/badge/Astro-5.16.9-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.18-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Sharp](https://img.shields.io/badge/Sharp-0.34.5-99CC00?style=for-the-badge&logo=sharp&logoColor=white)

[![Deploy](https://img.shields.io/github/actions/workflow/status/MasuRii/modernphotography-portfolio-template/deploy.yml?branch=main&style=flat-square&logo=github&label=deploy)](https://github.com/MasuRii/modernphotography-portfolio-template/actions/workflows/deploy.yml)
[![Version](https://img.shields.io/badge/version-1.0.0-blue?style=flat-square)](package.json)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

**A stunning, high-performance photography portfolio template built with Astro and Tailwind CSS. Perfect for photographers to showcase their work with style.**

![Screenshot of the Website](public/image.png)

[Live Demo](https://masurii.github.io/modernphotography-portfolio-template/) | [Documentation](#documentation) | [Quick Start](#quick-start)

</div>

---

## Features

- **Blazing Fast** - Built with Astro for optimal performance and minimal JavaScript
- **Image Optimized** - Sharp integration for automatic image optimization and LQIP placeholders
- **Gallery System** - Masonry grid layouts with category filtering (Portraits, Landscapes, Architecture, etc.)
- **Lightbox Viewer** - Full-screen image viewing with keyboard navigation, click/tap zoom, and mouse/touch panning. Selecting another photo resets the zoom.
- **Dark/Light Mode** - Theme toggle with system preference detection
- **Fully Responsive** - Mobile-first design that looks great on all devices
- **SEO Optimized** - Built-in sitemap, meta tags, and Open Graph images
- **Accessibility First** - WCAG 2.1 AA compliant with keyboard navigation
- **Easy Customization** - JSON-based content management for quick updates

## Tech Stack

| Category             | Technology                                                              |
| -------------------- | ----------------------------------------------------------------------- |
| **Framework**        | [Astro](https://astro.build) v5.16.9                                    |
| **Styling**          | [Tailwind CSS](https://tailwindcss.com) v4.1.18                         |
| **Image Processing** | [Sharp](https://sharp.pixelplumbing.com) v0.34.5                        |
| **State Management** | [Nanostores](https://github.com/nanostores/nanostores)                  |
| **E2E Testing**      | [Playwright](https://playwright.dev) v1.57.0                            |
| **Deployment**       | [GitHub Pages](https://pages.github.com) / [Vercel](https://vercel.com) |

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) (recommended) or [Node.js](https://nodejs.org) 18+
- [Git](https://git-scm.com)

### Installation

```bash
# Clone the repository
git clone https://github.com/MasuRii/modernphotography-portfolio-template.git
cd modernphotography-portfolio-template

# Install dependencies
bun install  # or npm install

# Start development server
bun dev  # or npm run dev
```

The site will be available at `http://localhost:4321`

## Commands

All commands are run from the root of the project:

| Command                  | Description                                |
| ------------------------ | ------------------------------------------ |
| `bun install`            | Install dependencies                       |
| `bun dev`                | Start local dev server at `localhost:4321` |
| `bun run build`          | Generate sitemap and build production site |
| `bun preview`            | Preview production build locally           |
| `bun run sitemap`        | Generate `public/sitemap.xml`              |
| `bun run lint`           | Run ESLint for code quality                |
| `bun run format`         | Run Prettier for code formatting           |
| `bun run typecheck`      | Run TypeScript type checking               |
| `bun run images:process` | Process and optimize gallery images        |

The sitemap uses `SITE_URL` (or `SITE`) when set; otherwise, it defaults to
`https://www.costel.me`, matching `public/robots.txt`.

## Project Structure

```
modernphotography-portfolio-template/
├── public/                    # Static assets (favicon, robots.txt, og-image)
├── src/
│   ├── assets/               # Images and fonts
│   │   └── images/           # Gallery and about images
│   │       ├── gallery/      # Categorized gallery images
│   ├── components/
│   │   ├── demo/             # Demo mode components (banner, modal)
│   │   ├── footer/           # Site footer
│   │   ├── gallery/          # Gallery components (MasonryGrid, CategoryGrid)
│   │   ├── hero/             # Hero slider component
│   │   ├── lightbox/         # Lightbox viewer
│   │   ├── navigation/       # Header, mobile menu, CTA
│   │   └── ThemeToggle.astro # Dark/light mode toggle
│   ├── data/                 # JSON content files
│   │   ├── branding.json     # Template branding info
│   │   ├── gallery-images.json   # Gallery image data
│   │   ├── photographer.json # Photographer profile
│   │   └── social-links.json # Social media links
│   ├── layouts/              # Page layouts
│   │   └── BaseLayout.astro  # Main layout with SEO
│   ├── pages/                # Astro pages
│   │   ├── index.astro       # Home page
│   │   ├── about.astro       # About page
│   │   ├── contact.astro     # Contact page
│   │   ├── privacy.astro     # Privacy and browser-storage notice
│   │   └── gallery/          # Gallery category pages
│   ├── store/                # Nanostores state management
│   └── styles/               # Global CSS
├── tests/                    # E2E and unit tests
├── scripts/                  # Build and utility scripts
├── .github/workflows/        # GitHub Actions CI/CD
└── package.json
```

## Customization

### Content

Edit the JSON files in `src/data/` to update your portfolio content:

- **`photographer.json`** - Your name, bio, contact info, services
- **`gallery-images.json`** - Gallery images with categories and metadata
- **`social-links.json`** - Social media profile links
- **`branding.json`** - Template branding and attribution

### Images

1. Replace images in `src/assets/images/gallery/` with your photos
2. Run `bun run images:process` to optimize them
3. Update `src/data/gallery-images.json` with new image metadata

#### Build-time Google Drive image

The `m45-pleiades-rgb` gallery entry is downloaded from Google Drive before each
production build and development-server startup. Its file ID comes from
`GOOGLE_DRIVE_LANDSCAPES_2_FILE_ID`, not from source code. Locally, copy
[.env.example](./.env.example) to `.env.local` if that file does not exist yet,
then set the ID there. Local environment files are ignored by Git; the example
file contains names only, not real Drive IDs.

For GitHub Actions, add a **repository secret** named
`GOOGLE_DRIVE_LANDSCAPES_2_FILE_ID` under **Settings > Secrets and variables >
Actions > Secrets**. The workflow passes it to the build as an environment
variable. Other build hosts must provide the same variable in their build
environment. Process environment values override local files, and a missing
or blank ID fails the build. Never use a `PUBLIC_` variable for a Drive ID.

The Drive file must have **General access: Anyone with the link** with viewer
access. No Google credentials are required. See [how-to-add.md](./how-to-add.md)
for the per-image local and GitHub setup.

The build keeps the Drive original in memory, then auto-orients and converts it
to `src/assets/images/gallery/m45-pleiades-rgb-drive.webp` (ignored by Git) at
maximum WebP quality. It preserves the source resolution when possible and
uses up to a 2,560-pixel longest edge. It adjusts dimensions to use as much of
the **1 MB (1,000,000 bytes)** limit as the image allows.

Astro exports this compressed image and optimized variants into `dist/_astro/`
for the gallery, hero, and lightbox. Every exported version is checked against
the same 1,000,000-byte limit. The high-resolution Drive original is never saved
or exported, and browsers load local assets rather than Google Drive.

Run `bun run build` (or `npm run build`) to fetch the latest image and rebuild.
A failed download, invalid image, or oversized export stops the build rather
than using a stale copy. The compressed exported image is publicly accessible
wherever you deploy the site, even though the source Drive file is only
discoverable through its shared link.

### Contact form

The contact form uses [Web3Forms](https://web3forms.com/) to email submissions
without a server. Its free plan currently lists 250 submissions per month; check
Web3Forms for current limits.
Create a form, verify the recipient email, then copy its access key into
`.env.local` as `PUBLIC_WEB3FORMS_ACCESS_KEY`. For GitHub Pages, add a repository
secret with that name; for Vercel, add it as a build environment variable.
The access key is intentionally included in the public site, as required by
Web3Forms; restrict the form to your domain and enable its spam protection.
The site stores theme and dismissed-demo-banner preferences in `localStorage`,
not cookies. The [Privacy & Cookies notice](./src/pages/privacy.astro) explains
those preferences and what contact-form data Web3Forms processes.

### Styling

The project uses Tailwind CSS with a custom design system. Key customization points:

- Colors and theme variables in `src/styles/global.css`
- Typography and spacing in component files
- Component-specific styles in their respective `.astro` files

## Deployment

This project supports both **GitHub Pages** and **Vercel** deployment:

### GitHub Pages (Automatic)

1. Push your code to GitHub
2. Enable GitHub Pages in repository settings (Settings → Pages → Source: GitHub Actions)
3. The included workflow will automatically build and deploy on every push to `main`
4. Your site will be available at `https://<username>.github.io/<repo-name>/`

The [deployment workflow](.github/workflows/deploy.yml) sets up Node.js 22 and Bun,
then runs the production build. Astro's build hooks download and compress all
configured Google Drive images and verify that each exported version is at most
1,000,000 bytes. A download, compression, or validation failure stops deployment.
Configure the required Drive repository secrets before the first build.
No Google credentials or separate `images:process` step are needed.

Commit `astro.config.mjs`, `scripts/google-drive-image.ts`, the gallery metadata,
placeholder data, and ignore rules along with the workflow. Generated Drive WebP
files and local environment files stay ignored; CI recreates the images using
its environment variables. If only a Drive image changes, use
**Actions → Deploy to GitHub Pages → Run workflow** to rebuild and publish it.

### Vercel

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Deploy!

Or use the CLI:

```bash
bun run deploy  # if deploy script is configured
```

### Other Platforms

For other platforms, run `bun build` and deploy the `dist/` folder.

## Documentation

For detailed information on customizing your portfolio, refer to the [Customization](#customization) section above.

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting a pull request.

We follow:

- [Conventional Commits](https://www.conventionalcommits.org/) for commit messages
- ESLint and Prettier for code style

---

<div align="center">

**Built with love by [MasuRii](https://github.com/MasuRii)**

If you found this helpful, please consider giving it a star!

[![GitHub stars](https://img.shields.io/github/stars/MasuRii/modernphotography-portfolio-template?style=social)](https://github.com/MasuRii/modernphotography-portfolio-template)

</div>
