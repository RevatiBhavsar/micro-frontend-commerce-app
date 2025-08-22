const express = require('express');
const router = express.Router();

const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', joinedDate: '2023-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', joinedDate: '2023-02-20' },
  { id: 3, name: 'Carol Williams', email: 'carol@example.com', role: 'Manager', joinedDate: '2023-03-10' },
  { id: 4, name: 'David Brown', email: 'david@example.com', role: 'User', joinedDate: '2023-04-05' },
  { id: 5, name: 'Eva Davis', email: 'eva@example.com', role: 'Admin', joinedDate: '2023-05-12' }
];

router.get('/', (req, res) => {
  res.json(users);
});

router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
});

module.exports = router;