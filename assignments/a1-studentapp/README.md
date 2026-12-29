# Assignment 1 - Student Registration Form

Web form that takes student details (name, email, roll number) and saves them in MongoDB using Mongoose.

## Setup

```
npm init -y
npm install express mongoose
```

## Folder structure

```
a1-studentapp/
  server.js
  public/
    index.html
```

## Run

Start MongoDB first, then:

```
node server.js
```

Open http://localhost:5000, fill the form and click Save Student. The record is saved in `studentDB.students` and a confirmation message is shown.

To check the saved data in mongosh:

```
use studentDB
db.students.find()
```
