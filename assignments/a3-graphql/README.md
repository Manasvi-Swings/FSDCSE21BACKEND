# Assignment 3 - Basic GraphQL API

GraphQL API using Express to get student information. The data is kept in an array.

## Setup

```
npm init -y
npm install express@4 graphql@15 express-graphql@0.12
```

## Run

```
node server.js
```

Open http://localhost:4000/graphql and run:

```
{ hello }

{ students { id name course } }

{ student(id: "1") { name course } }
```

## Output

```
{
  "data": {
    "student": {
      "name": "Aarav",
      "course": "CSE"
    }
  }
}
```
