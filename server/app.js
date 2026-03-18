const express = require('express');
const morgan = require('morgan');

const app = express();
const PORT = 3000;

// import data
const data = require('./data.json');

// middleware
app.use(morgan('dev'));
app.use(express.static('public'));

// routes
app.get('/data', (req, res) => {
  res.status(200).json(data);
});

// only start server if run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });
}

// export app for testing
module.exports = app;