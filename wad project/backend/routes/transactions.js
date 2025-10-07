const express = require('express');
const router = express.Router();
const db = require('../db');

// Add a transaction
router.post('/', (req, res) => {
  const { entity_type, entity_roll_number, type, amount, date } = req.body;
  if (!['student', 'teacher'].includes(entity_type)) {
    res.status(400).json({ error: 'Invalid entity_type. Must be "student" or "teacher".' });
    return;
  }
  const sql = 'INSERT INTO transactions (entity_type, entity_roll_number, type, amount, date) VALUES (?, ?, ?, ?, ?)';
  const params = [entity_type, entity_roll_number, type, amount, date];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Transaction added', data: { id: this.lastID, entity_type, entity_roll_number, type, amount, date } });
  });
});

// List transactions by entity type and roll number
router.get('/:entity_type/:entity_roll_number', (req, res) => {
  const { entity_type, entity_roll_number } = req.params;
  if (!['student', 'teacher'].includes(entity_type)) {
    res.status(400).json({ error: 'Invalid entity_type. Must be "student" or "teacher".' });
    return;
  }
  const sql = 'SELECT * FROM transactions WHERE entity_type = ? AND entity_roll_number = ? ORDER BY date DESC';
  const params = [entity_type, entity_roll_number];
  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Delete transaction by id
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM transactions WHERE id = ?';
  const params = [req.params.id];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Transaction not found' });
      return;
    }
    res.json({ message: 'Transaction deleted' });
  });
});

module.exports = router;
