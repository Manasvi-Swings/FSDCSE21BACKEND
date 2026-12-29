# FSDCSE21BACKEND

Lab experiments and assignments for FSD Workshop-I (25VA351).
Node.js, Express, MongoDB, GraphQL and React.

## Experiments

| No. | Experiment | Folder |
|---|---|---|
| 1 | Custom EventEmitter, DOM-like events, event loop | [exp01-events](experiments/exp01-events) |
| 2 | CRUD operations on files using fs | [exp02-fs-crud](experiments/exp02-fs-crud) |
| 3 | Basic HTTP server with http.createServer() | [exp03-http-server](experiments/exp03-http-server) |
| 4 | Basic GraphQL API using express-graphql | [exp04-graphql](experiments/exp04-graphql) |
| 5 | Routes for GET, POST, PUT, DELETE | [exp05-http-methods](experiments/exp05-http-methods) |
| 6 | Express server with separate HTML pages | [exp06-express-pages](experiments/exp06-express-pages) |
| 7 | MongoDB setup - studentDB with students collection | [exp07-mongodb-setup](experiments/exp07-mongodb-setup) |
| 8 | Insert, find, update and delete on studentDB.students | [exp08-mongodb-crud](experiments/exp08-mongodb-crud) |
| 9 | REST API using Express and MongoDB | [exp09-rest-api](experiments/exp09-rest-api) |
| 10 | Push the project to GitHub | [exp10-github](experiments/exp10-github) |

## Assignments

| No. | Assignment | Folder |
|---|---|---|
| 1 | Student registration form with Express, MongoDB and Mongoose | [a1-studentapp](assignments/a1-studentapp) |
| 2 | RESTful API with Express and MongoDB (CRUD) | [a2-rest-api](assignments/a2-rest-api) |
| 3 | Basic GraphQL API with a mutation | [a3-graphql](assignments/a3-graphql) |
| 4 | FSD Notes Portal - search and download notes (React + Express) | [a4-notes-portal](assignments/a4-notes-portal) |

## Folder structure

```
FSDCSE21BACKEND/
  experiments/
    exp01-events/
    exp02-fs-crud/
    exp03-http-server/
    exp04-graphql/
    exp05-http-methods/
    exp06-express-pages/
    exp07-mongodb-setup/
    exp08-mongodb-crud/
    exp09-rest-api/
    exp10-github/
  assignments/
    a1-studentapp/
    a2-rest-api/
    a3-graphql/
    a4-notes-portal/
  .gitignore
  README.md
```

## How to run

Requirements: Node.js and MongoDB (local or Atlas).

For folders that have a package.json:

```
cd <folder>
npm install
node server.js
```

- Exp 1, 2 and 3 use only core modules, so run the file directly with node.
- Exp 7 and 8 are mongosh scripts: `mongosh setup.js` and `mongosh crud.js`.
- Every folder has its own README with the steps.
