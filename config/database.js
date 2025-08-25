const mysql = require('mysql2');

// Create a connection pool
const pool = mysql.createPool({
    host: 'localhost',
    user: 'your_username', // IMPORTANT: Replace with your MySQL username
    password: 'your_password', // IMPORTANT: Replace with your MySQL password
    database: 'bookstore', // IMPORTANT: Replace with your database name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool.promise();
