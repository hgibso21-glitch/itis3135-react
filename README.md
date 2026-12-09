# ITIS 3135 React Site

A React and Vite recreation of the Home, Introduction, Contract, and About pages from the ITIS 3135 course site.

Live site: https://hgibso21-glitch.github.io/itis3135-react/

## Run locally

```sh
npm install
npm run dev
```

The page links use hash-based routes so they work on GitHub Pages without server-side route configuration.

## Build

```sh
npm run build
npm run preview
```

For the first deployment, set the repository's Pages source to GitHub Actions in Settings > Pages. After that, GitHub Actions builds and publishes the site whenever `main` is updated.
