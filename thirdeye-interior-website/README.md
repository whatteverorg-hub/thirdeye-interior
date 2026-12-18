# THIRDEYE INTERIOR website

A React + Vite + Tailwind CSS website scaffold.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Production build

Run `npm run build`. The production files are generated in `dist/`.

## Before publishing

Confirm business details and replace inspiration/stock images with approved project photos. The contact form opens WhatsApp; it does not store submissions on a server.


## Deploy to GitHub Pages

This project is configured for a GitHub repository named `thirdeye-interior`.
Upload the **contents** of this folder to the root of that repository (do not upload `node_modules` or the ZIP itself). The included GitHub Actions workflow builds and deploys the site whenever you push to `main`.

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After the workflow succeeds, the site will be available at:

`https://YOUR-GITHUB-USERNAME.github.io/thirdeye-interior/`

If you use a different repository name, update the `base` value in `vite.config.js` to `'/YOUR-REPOSITORY-NAME/'`.
