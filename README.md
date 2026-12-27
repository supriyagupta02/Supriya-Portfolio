# Supriya Gupta — Portfolio

A static React + Vite portfolio designed for GitHub Pages. It does not use FastAPI, Supabase, a database, server-side APIs, or environment variables.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build locally

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy to GitHub Pages

This repository is configured for:

`https://supriyagupta02.github.io/supriya-portfolio/`

1. Create or use a GitHub repository named **supriya-portfolio** under **supriyagupta02**.
2. Copy the project files into the repository root.
3. Commit and push the files to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, select **GitHub Actions** as the source.
6. The workflow in `.github/workflows/deploy.yml` builds the Vite app and publishes `dist/`.
7. After the workflow succeeds, open the URL above.

If you choose a different repository name, update `base` in `vite.config.js` to `/<your-repository-name>/`. For a user/organization site repository named `supriyagupta02.github.io`, use `base: "/"`.

## Update your content

- Edit professional summary, experience, capabilities and project descriptions in `src/App.jsx`.
- Update styles in `src/styles.css`.
- Update email, LinkedIn and GitHub links in the `profile` object in `src/App.jsx`.
- To add a resume, place the PDF in `public/resume/` and add a link to `/supriya-portfolio/resume/your-resume.pdf` (or the matching base path).

## Important

This is a static portfolio. The contact action opens the visitor's email application using `mailto:`; it does not submit or store messages. Do not put secrets or API keys in this repository.
