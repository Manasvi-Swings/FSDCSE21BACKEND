const express = require('express');

const app = express();
app.use(express.json());

let books = [
  { id: 1, title: 'Node.js Basics', author: 'Ravi Kumar' },
  { id: 2, title: 'Learning Express', author: 'Neha Singh' }
];

// GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// GET one book
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

// POST - add a book
app.post('/books', (req, res) => {
  const { title, author } = req.body || {};
  if (!title || !author) {
    return res.status(400).json({ message: 'title and author are required' });
  }

  const newBook = {
    id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
    title,
    author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT - update a book
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const { title, author } = req.body || {};
  if (title) book.title = title;
  if (author) book.author = author;
  res.json(book);
});

// DELETE - remove a book
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Book not found' });

  books.splice(index, 1);
  res.json({ message: 'Book deleted' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
