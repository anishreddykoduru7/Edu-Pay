import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Transactions from './Transactions';

const rupee = '\u20B9';

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({ roll_number: '', name: '', email: '', salary: '' });
  const [searchName, setSearchName] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const apiBase = 'http://localhost:5000/api/teachers';

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(apiBase);
      setTeachers(res.data);
    } catch (err) {
      setError('');
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddTeacher = async () => {
    setError('');
    setMessage('');
    try {
      await axios.post(apiBase, {
        roll_number: form.roll_number,
        name: form.name,
        email: form.email,
        salary: parseFloat(form.salary),
      });
      setMessage('Teacher added successfully');
      setForm({ roll_number: '', name: '', email: '', salary: '' });
      fetchTeachers();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add teacher');
    }
  };

  const handleSearch = async () => {
    setError('');
    setMessage('');
    if (!searchName) {
      fetchTeachers();
      return;
    }
    try {
      const res = await axios.get(`${apiBase}/search/${searchName}`);
      setTeachers(res.data);
    } catch (err) {
      setError('Search failed');
    }
  };

  const handleDelete = async (roll_number) => {
    setError('');
    setMessage('');
    try {
      await axios.delete(`${apiBase}/${roll_number}`);
      setMessage('Teacher deleted successfully');
      if (selectedTeacher && selectedTeacher.roll_number === roll_number) {
        setSelectedTeacher(null);
      }
      fetchTeachers();
    } catch (err) {
      setError('Failed to delete teacher');
    }
  };

  const handleSelectTeacher = async (roll_number) => {
    setError('');
    setMessage('');
    try {
      const res = await axios.get(`${apiBase}/${roll_number}`);
      setSelectedTeacher(res.data);
    } catch (err) {
      setError('Failed to fetch teacher details');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Manage Teachers</h2>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          name="roll_number"
          placeholder="Roll Number"
          value={form.roll_number}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <button onClick={handleAddTeacher}>Add Teacher</button>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Search by name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          style={{ marginRight: '5px' }}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={() => { setSearchName(''); fetchTeachers(); }}>Clear</button>
      </div>
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
      {message && <div style={{ color: 'green', marginBottom: '10px' }}>{message}</div>}
      <table border="1" cellPadding="5" cellSpacing="0" style={{ marginBottom: '10px', width: '100%' }}>
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Email</th>
            <th>Salary ({rupee})</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.roll_number}>
              <td>{t.roll_number}</td>
              <td>{t.name}</td>
              <td>{t.email}</td>
              <td>{t.salary}</td>
              <td>
                <button onClick={() => handleSelectTeacher(t.roll_number)}>Details</button>
                <button onClick={() => handleDelete(t.roll_number)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedTeacher && (
        <div>
          <h3>Teacher Details</h3>
          <p><strong>Roll Number:</strong> {selectedTeacher.roll_number}</p>
          <p><strong>Name:</strong> {selectedTeacher.name}</p>
          <p><strong>Email:</strong> {selectedTeacher.email}</p>
          <p><strong>Salary:</strong> {rupee}{selectedTeacher.salary}</p>
          <Transactions entityType="teacher" entityRollNumber={selectedTeacher.roll_number} />
        </div>
      )}
    </div>
  );
}

export default Teachers;
