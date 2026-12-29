# ARD Solutions Website

Static one-page website built with React, Vite, and Tailwind CSS v4.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. Create an empty repository on GitHub.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions** (needed once).
3. Push this folder:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

## Before publishing
1. Replace `hello@ardsolutions.id` in `src/App.jsx` with your active business email.
2. Add verified project links and real screenshots when ready.
3. Review the project descriptions and remove anything you do not want to publish yet.
4. Add actual LinkedIn/GitHub links if you want them in the footer or contact area.

The founder photo is stored at `public/images/founder-ardi.jpg`.
