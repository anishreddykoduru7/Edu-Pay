const express = require('express');
const router = express.Router();
const db = require('../db');

// Add a student
router.post('/', (req, res) => {
  const { roll_number, name, email, scholarship, total_fee } = req.body;
  const sql = 'INSERT INTO students (roll_number, name, email, scholarship, total_fee) VALUES (?, ?, ?, ?, ?)';
  const params = [roll_number, name, email, scholarship, total_fee];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Student added', data: { roll_number, name, email, scholarship, total_fee } });
  });
});

// Get student by roll number
router.get('/:roll_number', (req, res) => {
  const sql = 'SELECT * FROM students WHERE roll_number = ?';
  const params = [req.params.roll_number];
  db.get(sql, params, (err, row) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }
    res.json(row);
  });
});

// Search students by name (partial match)
router.get('/search/:name', (req, res) => {
  const sql = 'SELECT * FROM students WHERE name LIKE ?';
  const params = ['%' + req.params.name + '%'];
  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Delete student by roll number
router.delete('/:roll_number', (req, res) => {
  const sql = 'DELETE FROM students WHERE roll_number = ?';
  const params = [req.params.roll_number];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }
    res.json({ message: 'Student deleted' });
  });
});

module.exports = router;
