import React, { useState, useEffect } from 'react';
import axios from 'axios';

const rupee = '\u20B9';

function Transactions({ entityType, entityRollNumber }) {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ type: '', amount: '', date: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const apiBase = 'http://localhost:5000/api/transactions';

  useEffect(() => {
    fetchTransactions();
  }, [entityType, entityRollNumber]);

  const fetchTransactions = async () => {
    if (!entityType || !entityRollNumber) return;
    try {
      const res = await axios.get(`${apiBase}/${entityType}/${entityRollNumber}`);
      setTransactions(res.data);
    } catch (err) {
      setError('Failed to fetch transactions');
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddTransaction = async () => {
    setError('');
    setMessage('');
    if (!form.type || !form.amount || !form.date) {
      setError('Please fill all transaction fields');
      return;
    }
    try {
      await axios.post(apiBase, {
        entity_type: entityType,
        entity_roll_number: entityRollNumber,
        type: form.type,
        amount: parseFloat(form.amount),
        date: form.date,
      });
      setMessage('Transaction added successfully');
      setForm({ type: '', amount: '', date: '' });
      fetchTransactions();
    } catch (err) {
      setError('Failed to add transaction');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setMessage('');
    try {
      await axios.delete(`${apiBase}/${id}`);
      setMessage('Transaction deleted successfully');
      fetchTransactions();
    } catch (err) {
      setError('Failed to delete transaction');
    }
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h4>Transactions</h4>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          name="type"
          placeholder="Type"
          value={form.type}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <button onClick={handleAddTransaction}>Add Transaction</button>
      </div>
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
      {message && <div style={{ color: 'green', marginBottom: '10px' }}>{message}</div>}
      <table border="1" cellPadding="5" cellSpacing="0" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount ({rupee})</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.type}</td>
              <td>{t.amount}</td>
              <td>{t.date}</td>
              <td>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {transactions.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center' }}>No transactions found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Transactions;
