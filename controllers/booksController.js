const db = require('../config/database');

// @desc    Get all books as JSON
// @route   GET /books
// @access  Public
exports.getAllBooks = async (req, res, next) => {
    try {
        const [books] = await db.query('SELECT * FROM books');
        res.status(200).json({
            success: true,
            count: books.length,
            data: books
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
