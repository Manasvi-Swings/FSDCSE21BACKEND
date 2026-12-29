const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

const courses = [
  { id: '1', name: 'Full Stack Development', duration: '6 months' },
  { id: '2', name: 'Data Structures', duration: '4 months' },
  { id: '3', name: 'Cloud Computing', duration: '3 months' }
];

const schema = buildSchema(`
  type Course {
    id: ID
    name: String
    duration: String
  }

  type Query {
    hello: String
    courses: [Course]
    course(id: ID!): Course
  }
`);

const root = {
  hello: () => 'Hello from GraphQL',
  courses: () => courses,
  course: ({ id }) => courses.find(c => c.id === id)
};

app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

app.listen(4000, () => {
  console.log('GraphQL server running at http://localhost:4000/graphql');
});
