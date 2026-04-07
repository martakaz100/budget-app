# Budget App

This app is built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Publish updates to GitHub

This repository is set up so that `main` is the live branch and GitHub Pages deploys automatically whenever `main` changes.

Recommended flow for updates:

1. Create a new branch for your work.
2. Make your changes and test them locally.
3. Commit your changes.
4. Push the branch to GitHub.
5. Open a pull request into `main`.
6. Merge the pull request when it looks right.

Example commands:

```bash
git checkout main
git pull
git checkout -b my-change
git add .
git commit -m "Describe the change"
git push -u origin my-change
```

After the branch is merged into `main`, GitHub Pages will rebuild the site automatically.

## First-time GitHub Pages setup

In the GitHub repository:

1. Open `Settings`.
2. Open `Pages`.
3. Under `Build and deployment`, choose `GitHub Actions` as the source.

Once that is enabled, the site will be published from the workflow in this repository.
