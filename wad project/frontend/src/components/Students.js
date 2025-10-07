import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Transactions from './Transactions';

const rupee = '\u20B9';

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ roll_number: '', name: '', email: '', scholarship: '', total_fee: '' });
  const [searchName, setSearchName] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const apiBase = 'http://localhost:5000/api/students';

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(apiBase);
      setStudents(res.data);
      setError(''); // Clear error on successful fetch
    } catch (err) {
      setError('');
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddStudent = async () => {
    setError('');
    setMessage('');
    try {
      await axios.post(apiBase, {
        roll_number: form.roll_number,
        name: form.name,
        email: form.email,
        scholarship: parseFloat(form.scholarship),
        total_fee: parseFloat(form.total_fee),
      });
      setMessage('Student added successfully');
      setForm({ roll_number: '', name: '', email: '', scholarship: '', total_fee: '' });
      fetchStudents();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add student');
    }
  };

  const handleSearch = async () => {
    setError('');
    setMessage('');
    if (!searchName) {
      fetchStudents();
      return;
    }
    try {
      const res = await axios.get(`${apiBase}/search/${searchName}`);
      setStudents(res.data);
      setError(''); // Clear error on successful search fetch
    } catch (err) {
      setError('');
    }
  };

  const handleDelete = async (roll_number) => {
    setError('');
    setMessage('');
    try {
      await axios.delete(`${apiBase}/${roll_number}`);
      setMessage('Student deleted successfully');
      if (selectedStudent && selectedStudent.roll_number === roll_number) {
        setSelectedStudent(null);
      }
      fetchStudents();
    } catch (err) {
      setError('');
    }
  };

  const handleSelectStudent = async (roll_number) => {
    setError('');
    setMessage('');
    try {
      const res = await axios.get(`${apiBase}/${roll_number}`);
      setSelectedStudent(res.data);
    } catch (err) {
      setError('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Manage Students</h2>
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
          name="scholarship"
          placeholder="Scholarship"
          value={form.scholarship}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <input
          type="number"
          name="total_fee"
          placeholder="Total Fee"
          value={form.total_fee}
          onChange={handleInputChange}
          style={{ marginRight: '5px' }}
        />
        <button onClick={handleAddStudent}>Add Student</button>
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
        <button onClick={() => { setSearchName(''); fetchStudents(); }}>Clear</button>
      </div>
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
      {message && <div style={{ color: 'green', marginBottom: '10px' }}>{message}</div>}
      <table border="1" cellPadding="5" cellSpacing="0" style={{ marginBottom: '10px', width: '100%' }}>
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Email</th>
            <th>Scholarship ({rupee})</th>
            <th>Total Fee ({rupee})</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.roll_number}>
              <td>{s.roll_number}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.scholarship}</td>
              <td>{s.total_fee}</td>
              <td>
                <button onClick={() => handleSelectStudent(s.roll_number)}>Details</button>
                <button onClick={() => handleDelete(s.roll_number)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedStudent && (
        <div>
          <h3>Student Details</h3>
          <p><strong>Roll Number:</strong> {selectedStudent.roll_number}</p>
          <p><strong>Name:</strong> {selectedStudent.name}</p>
          <p><strong>Email:</strong> {selectedStudent.email}</p>
          <p><strong>Scholarship:</strong> {rupee}{selectedStudent.scholarship}</p>
          <p><strong>Total Fee:</strong> {rupee}{selectedStudent.total_fee}</p>
          <Transactions entityType="student" entityRollNumber={selectedStudent.roll_number} />
        </div>
      )}
    </div>
  );
}

export default Students;
