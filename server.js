const express = require('express');
const app = express();
const PORT = 3020;
app.get('/', (req, res) => res.send('Welcome to Web Development II'));
app.get('/about', (req, res) => {
  res.send('This server was built by Justin Saldana for Web Development II, Week 1.');
});
app.get('/week/1', (req, res) => res.send('Week 1 covered Node.js, npm, Express, routes, requests, and debugging.'));
app.get('/time', (req, res) => res.send(new Date().toLocaleTimeString()));
app.get('/search', (req, res) => res.send('You searched for: ' + (req.query.q || 'nothing')));
app.use(express.urlencoded({ extended: true }));
app.get('/signup', (req, res) => {
  res.send(`<form method="POST" action="/signup">
  <label>Name: <input type="text" name="name"></label>
  <label>Email: <input type="email" name="email"></label>
  <button type="submit">Sign up</button>
</form>`);
});
app.post('/signup', (req, res) => {
  console.log(req.body);
  res.send('Thanks for signing up, ' + req.body.name + '!');
});
app.get('/parse', (req, res) => {
  console.log('Raw data:', req.query.data);
  try {
    const data = JSON.parse(req.query.data);
    res.send('Parsed OK: ' + JSON.stringify(data));
  } catch (err) {
    res.status(400).send('Invalid JSON: ' + err.message);
  }
});
app.listen(PORT, (err) => {
  if (err) { console.error('Server failed to start:', err); return; }
  console.log('Server listening on http://localhost:' + PORT);
});
