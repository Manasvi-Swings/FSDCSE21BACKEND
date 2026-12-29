const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

function sendPage(res, fileName) {
  const filePath = path.join(__dirname, 'pages', fileName);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Could not load the page');
      return;
    }
    res.send(data);
  });
}

app.get('/', (req, res) => sendPage(res, 'index.html'));
app.get('/about', (req, res) => sendPage(res, 'about.html'));
app.get('/contact', (req, res) => sendPage(res, 'contact.html'));

app.use((req, res) => {
  res.status(404).send('<h2>404 - Page not found</h2>');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
