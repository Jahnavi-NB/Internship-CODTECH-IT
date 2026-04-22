const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Sample in-memory database
let books = [
    { id: 1, title: "Java Basics", author: "John Doe" },
    { id: 2, title: "Python Guide", author: "Jane Smith" }
];


// ✅ GET all books
app.get('/books', (req, res) => {
    res.json(books);
});


// ✅ GET single book by ID
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
});


// ✅ CREATE new book
app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ message: "Title and Author required" });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});


// ✅ UPDATE book
app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;

    res.json({ message: "Book updated", book });
});


// ✅ DELETE book
app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    books.splice(index, 1);
    res.json({ message: "Book deleted" });
});


// ✅ Server start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});