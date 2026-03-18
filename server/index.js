// here we're importing your express app
const server = require('./app');

// We're telling the app to listen for network requests on port 3000
server.listen(3000, function() {
  console.log('Server is listening on http://localhost:3000');
});

// this is just to show the path to the server directory
console.log(__dirname);