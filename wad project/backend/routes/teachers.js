const express = require('express');
const router = express.Router();
const db = require('../db');

// Add a teacher
router.post('/', (req, res) => {
  const { roll_number, name, email, salary } = req.body;
  const sql = 'INSERT INTO teachers (roll_number, name, email, salary) VALUES (?, ?, ?, ?)';
  const params = [roll_number, name, email, salary];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Teacher added', data: { roll_number, name, email, salary } });
  });
});

// Get teacher by roll number
router.get('/:roll_number', (req, res) => {
  const sql = 'SELECT * FROM teachers WHERE roll_number = ?';
  const params = [req.params.roll_number];
  db.get(sql, params, (err, row) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Teacher not found' });
      return;
    }
    res.json(row);
  });
});

// Search teachers by name (partial match)
router.get('/search/:name', (req, res) => {
  const sql = 'SELECT * FROM teachers WHERE name LIKE ?';
  const params = ['%' + req.params.name + '%'];
  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Delete teacher by roll number
router.delete('/:roll_number', (req, res) => {
  const sql = 'DELETE FROM teachers WHERE roll_number = ?';
  const params = [req.params.roll_number];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Teacher not found' });
      return;
    }
    res.json({ message: 'Teacher deleted' });
  });
});

module.exports = router;
