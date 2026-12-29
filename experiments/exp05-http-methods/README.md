# Experiment 5 - GET, POST, PUT, DELETE routes

Express routes for a list of books stored in an array.

## Run

```
npm install
node server.js
```

| Method | Route | Work |
|---|---|---|
| GET | /books | get all books |
| GET | /books/:id | get one book |
| POST | /books | add a book |
| PUT | /books/:id | update a book |
| DELETE | /books/:id | delete a book |

Test in Postman or Thunder Client. For POST and PUT use Body -> raw -> JSON:

```
{
  "title": "MongoDB Guide",
  "author": "Amit Verma"
}
```

## Output

```
POST /books -> 201 Created
{"id":3,"title":"MongoDB Guide","author":"Amit Verma"}

PUT /books/3 -> 200 OK
{"id":3,"title":"MongoDB Complete Guide","author":"Amit Verma"}

DELETE /books/2 -> 200 OK
{"message":"Book deleted"}

GET /books/99 -> 404 Not Found
{"message":"Book not found"}
```
