# Experiment 9 - REST API using Express and MongoDB

REST API for students using Express, MongoDB and Mongoose.

| Method | Route | Work |
|---|---|---|
| POST | /students | add a new student |
| GET | /students | get all students |
| PUT | /students/:id | update a student by id |
| DELETE | /students/:id | delete a student by id |

## Folder structure

```
exp09-rest-api/
  server.js            express app and mongodb connection
  models/Student.js    mongoose schema and model
  routes/students.js   all /students routes
```

## Run

Start MongoDB, then:

```
npm install
node server.js
```

The API runs on http://localhost:5000 and connects to `mongodb://127.0.0.1:27017/studentDB`. To use Atlas, set the `MONGO_URI` environment variable before running.

Test in Postman. Body for POST (raw -> JSON):

```
{
  "name": "Neha",
  "age": 21,
  "course": "CSE",
  "email": "neha@example.com"
}
```

## Output

```
POST /students -> 201 Created
{"name":"Neha","age":21,"course":"CSE","email":"neha@example.com","_id":"6b33f9c5ebd0421e8e2d4af9", ...}

PUT /students/6b33f9c5ebd0421e8e2d4af9  (body: {"age": 22}) -> 200 OK
{"_id":"6b33f9c5ebd0421e8e2d4af9","name":"Neha","age":22, ...}

DELETE /students/6b33f9c5ebd0421e8e2d4af9 -> 200 OK
{"message":"Student deleted"}

POST /students  (body: {"name": "No Age"}) -> 400 Bad Request
{"error":"Student validation failed: course: Path `course` is required., age: Path `age` is required."}
```
