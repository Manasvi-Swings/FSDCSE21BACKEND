# Assignment 2 - RESTful API with Express and MongoDB

REST API endpoints to create, read, update and delete student records.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Setup

```
npm init -y
npm install express mongoose
```

## Run

Start MongoDB, then:

```
node server.js
```

## Testing

Use Postman or Thunder Client. For POST and PUT select Body -> raw -> JSON:

```
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 102
}
```

## Output

```
POST /students -> 201 Created
{"name":"Aarav Sharma","email":"aarav@example.com","rollno":102,"_id":"6b33f9f166c285404adfbaf7","__v":0}

PUT /students/6b33f9f166c285404adfbaf7  (body: {"rollno": 105}) -> 200 OK
{"_id":"6b33f9f166c285404adfbaf7","name":"Aarav Sharma","email":"aarav@example.com","rollno":105,"__v":0}

DELETE /students/6b33f9f166c285404adfbaf7 -> 200 OK
{"message":"Student deleted successfully"}

GET /students/abc -> 400 Bad Request
{"message":"Invalid student ID"}
```
