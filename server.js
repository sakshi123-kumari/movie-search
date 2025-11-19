const express = require('express');
const app = express();
const port = 3000;

let movies = [
  { id: 1, title: "Inception", rating: 9 },
  { id: 2, title: "Interstellar", rating: 8.5 },
  { id: 3, title: "Dangal", rating: 8.4 }
];

app.get('/movies/search', (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res.json([]);
  }

  const term = title.toLowerCase();

  const results = movies.filter(m =>
    m.title.toLowerCase().includes(term)
  );

  res.json(results);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

