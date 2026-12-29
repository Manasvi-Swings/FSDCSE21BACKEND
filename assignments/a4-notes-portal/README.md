# Assignment 4 - FSD Notes Portal

Students can search the notes and download the PDF files.

- React shows the list of notes. The search box filters the list by file name using useState, filter and map.
- When Download is clicked, Express sends the file from the `files` folder.

## Folder structure

```
a4-notes-portal/
  server.js
  files/
    FSD-Node.pdf
    React-Notes.pdf
    JavaScript-Notes.pdf
  client/        (React app made with Vite)
    src/App.jsx
```

## Run

Backend (port 5000):

```
npm install
node server.js
```

Frontend, in another terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173
