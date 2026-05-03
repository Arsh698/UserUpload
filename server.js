const express = require('express');
const app = express();

const usersRouter = require('./routes/users');

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.redirect('/users');
});

app.use('/users', usersRouter);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});