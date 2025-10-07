const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DBSOURCE = path.join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(DBSOURCE, (err) => {
  if (err) {
    console.error('Could not connect to database', err);
  } else {
    console.log('Connected to SQLite database');
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS students (
        roll_number TEXT PRIMARY KEY,
        name TEXT,
        email TEXT,
        scholarship REAL,
        total_fee REAL
      )`);

      db.run(`CREATE TABLE IF NOT EXISTS teachers (
        roll_number TEXT PRIMARY KEY,
        name TEXT,
        email TEXT,
        salary REAL
      )`);

      db.run(`CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        entity_type TEXT,
        entity_roll_number TEXT,
        type TEXT,
        amount REAL,
        date TEXT,
        FOREIGN KEY(entity_roll_number) REFERENCES students(roll_number)
      )`);
    });
  }
});

module.exports = db;
