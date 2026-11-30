# Breaking Barriers: The Changing Roles of Women at Tech

A static copy of the exhibit that runs on GitHub Pages (no Base44 account needed).

## What is in this folder

- `docs/` : the finished website. This is the only folder GitHub Pages needs.
- `src/` : the source code (React). Panel text is in `src/data/panels.json`.
- `public/images/` : the exhibit images.
- `package.json`, `vite.config.js`, etc. : build settings.

## Publish on GitHub Pages

1. Create a new **public** repository on github.com.
2. Click **uploading an existing file**, drag in everything inside this folder, and click **Commit changes**.
3. Go to **Settings > Pages**. Under **Branch**, pick `main` and the `/docs` folder, then **Save**.
4. After a minute or two the page shows your link: `https://YOUR-USERNAME.github.io/REPO-NAME/`

## Editing later (optional, needs Node.js installed)

    npm install
    npm run dev      # preview on your computer
    npm run build    # rebuilds the docs/ folder

After `npm run build`, upload the new `docs/` folder to GitHub to update the live site.
