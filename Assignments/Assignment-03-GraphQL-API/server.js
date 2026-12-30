const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema');
const rootValue = require('./resolvers');

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.get('/', (req, res) => {
  res.redirect('/graphql');
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'basic-graphql-api',
    endpoint: '/graphql'
  });
});

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true
  })
);

function startServer() {
  const server = app.listen(PORT, () => {
    console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
  });
  return server;
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
