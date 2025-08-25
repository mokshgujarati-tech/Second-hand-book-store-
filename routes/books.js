const express = require('express');
const router = express.Router();
const { getAllBooks } = require('../controllers/booksController');

// This route handles GET requests to /books
router.get('/', getAllBooks);

module.exports = router;
