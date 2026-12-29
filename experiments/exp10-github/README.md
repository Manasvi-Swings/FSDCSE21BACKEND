# Experiment 10 - Push the project to GitHub

Push the MongoDB + Express project to GitHub with a proper README.md, a .gitignore file and a clean folder structure.

This repository is the output of this experiment.

## Steps

1. Create an empty repository on GitHub (without README).
2. Run these commands in the project folder:

```
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/Manasvi-Swings/FSDCSE21BACKEND.git
git push -u origin main
```

3. After finishing each experiment:

```
git add .
git commit -m "exp X: message"
git push
```

## .gitignore

```
node_modules/
.env
*.log
dist/
```

- `node_modules/` is not uploaded because it can be made again with `npm install`. Only package.json and package-lock.json are uploaded.
- `.env` keeps passwords and connection strings, so it should never go to GitHub.
- `dist/` is the build output of the React app.

The folder structure of the repo is shown in the main README.
