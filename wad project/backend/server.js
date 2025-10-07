const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const studentsRouter = require('./routes/students');
const teachersRouter = require('./routes/teachers');
const transactionsRouter = require('./routes/transactions');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/students', studentsRouter);
app.use('/api/teachers', teachersRouter);
app.use('/api/transactions', transactionsRouter);

app.get('/', (req, res) => {
  res.send('Student-Teacher Management API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
