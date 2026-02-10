const express = require('express');
const router = express.Router();

// Import controllers here
// const exampleController = require('../controllers/exampleController');

// Define routes
router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Welcome to the API!'
  });
});

// Add more routes as needed
// router.get('/example', exampleController.exampleFunction);

module.exports = router;