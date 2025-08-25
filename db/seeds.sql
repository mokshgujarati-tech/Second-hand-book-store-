USE bookstore;

INSERT INTO books (title, author, price, description, image_url, stock) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 10.99, 'A novel about the American dream.', 'https://example.com/gatsby.jpg', 5),
('To Kill a Mockingbird', 'Harper Lee', 12.50, 'A classic of modern American literature.', 'https://example.com/mockingbird.jpg', 3),
('1984', 'George Orwell', 8.99, 'A dystopian novel about totalitarianism.', 'https://example.com/1984.jpg', 7),
('The Catcher in the Rye', 'J.D. Salinger', 9.75, 'A story about teenage angst and alienation.', 'https://example.com/catcher.jpg', 2);

-- Create a default admin user with a placeholder password
-- IMPORTANT: You should change this password immediately
INSERT INTO users (username, password, role) VALUES ('admin', 'admin123', 'admin');
