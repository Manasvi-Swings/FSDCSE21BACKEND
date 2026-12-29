# Experiment 7 - MongoDB Setup

Install MongoDB and create a database `studentDB` with a collection `students`.

## Option 1 - Install locally (Windows)

1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community and install it. Keep "Install MongoDB as a Service" checked so it starts on its own.
2. Download and install mongosh from https://www.mongodb.com/try/download/shell
3. Open a terminal and run `mongosh`. It connects to `mongodb://127.0.0.1:27017`.

## Option 2 - MongoDB Atlas

1. Create a free account on https://www.mongodb.com/atlas and make a free (M0) cluster.
2. In Database Access add a user, and in Network Access allow your IP address.
3. Click Connect -> Shell, copy the connection string and run `mongosh "<connection string>"`.

## Create the database and collection

```
mongosh setup.js
```

Or type these commands inside mongosh:

```
use studentDB
db.createCollection("students")
show dbs
show collections
```

A database shows in `show dbs` only after it has at least one collection.

## Output

```
students collection created
Database: studentDB
Collections: students
```
