const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./config/database');

const app = express();

// Set up view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parser middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Set static folder
app.use(express.static(path.join(__dirname, 'public')));

// Home page route
app.get('/', async (req, res) => {
    try {
        const [books] = await db.query('SELECT * FROM books');
        res.render('index', { books: books });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
});

// Mount routers
const booksRouter = require('./routes/books');
app.use('/books', booksRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
