const express = require('express');
const router = express.Router();

let users = [];
let nextId = 1;

router.get('/', (req, res) => {
  res.render('list', {
    users: users
  });
});

router.get('/new', (req, res) => {
  res.render('new');
});

router.post('/', (req, res) => {
  const newUser = {
    id: nextId,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    gender: req.body.gender,
    age: req.body.age
  };

  users.push(newUser);
  nextId++;

  res.redirect('/users');
});

router.get('/:id', (req, res) => {
  const userId = Number(req.params.id);
  const foundUser = users.find((user) => user.id === userId);

  if (!foundUser) {
    return res.status(404).send('User not found');
  }

  res.render('show', {
    user: foundUser
  });
});

module.exports = router;