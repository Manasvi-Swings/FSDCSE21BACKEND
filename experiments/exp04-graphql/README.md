# Experiment 4 - Basic GraphQL API

GraphQL API using express-graphql. Course data is kept in an array.

## Setup

```
npm init -y
npm install express@4 graphql@15 express-graphql@0.12
```

## Run

```
node server.js
```

Open http://localhost:4000/graphql (GraphiQL opens in the browser) and run:

```
{ hello }

{ courses { id name duration } }

{ course(id: "2") { name duration } }
```

## Output

```
{
  "data": {
    "course": {
      "name": "Data Structures",
      "duration": "4 months"
    }
  }
}
```
