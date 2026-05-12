import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Make sure this matches your backend exactly
const API_URL = 'http://localhost:5000/api/assignments';

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  // Load assignments when page loads
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      console.log('Fetching from:', API_URL);
      const response = await axios.get(API_URL);
      console.log('Data received:', response.data);
      setAssignments(response.data);
      setError('');
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Cannot connect to backend. Make sure it\'s running on port 5000');
    }
  };

  // CREATE - Add a new assignment
  const addAssignment = async (e) => {
    e.preventDefault();
    if (!title || !dueDate) {
      setError('Please fill in both fields');
      return;
    }
    
    try {
      console.log('Adding:', { title, dueDate });
      await axios.post(API_URL, { title, dueDate });
      setTitle('');
      setDueDate('');
      fetchAssignments();
      setError('');
    } catch (err) {
      console.error('Add error:', err);
      setError('Failed to add assignment');
    }
  };

  // UPDATE - Mark as submitted
  const markSubmitted = async (id) => {
    try {
      await axios.patch(`${API_URL}/${id}/submit`);
      fetchAssignments();
    } catch (err) {
      console.error('Update error:', err);
      setError('Failed to mark as submitted');
    }
  };

  // DELETE - Remove an assignment
  const deleteAssignment = async (id) => {
    if (window.confirm('Delete this assignment?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchAssignments();
      } catch (err) {
        console.error('Delete error:', err);
        setError('Failed to delete assignment');
      }
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'Arial' }}>
      <h1>📚 Student Assignment Tracker</h1>
      
      {error && (
        <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px', marginBottom: '20px' }}>
          ⚠️ {error}
        </div>
      )}
      
      {/* Add Assignment Form */}
      <form onSubmit={addAssignment} style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h3>Add New Assignment</h3>
        <input
          type="text"
          placeholder="Assignment title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', backgroundColor: '#4caf50', color: 'white', border: 'none', cursor: 'pointer' }}>
          Add Assignment
        </button>
      </form>
      
      {/* Assignments List */}
      <h3>Assignments ({assignments.length})</h3>
      {assignments.length === 0 && (
        <p>No assignments yet. Add one above!</p>
      )}
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {assignments.map(assignment => (
          <li key={assignment.id} style={{
            border: '1px solid #ddd',
            padding: '12px',
            marginBottom: '8px',
            borderRadius: '4px',
            backgroundColor: assignment.submitted ? '#e8f5e9' : 'white'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{assignment.title}</strong> - Due: {assignment.dueDate}
                {assignment.submitted && <span style={{ marginLeft: '10px', color: 'green' }}>✅</span>}
              </div>
              <div>
                {!assignment.submitted && (
                  <button 
                    onClick={() => markSubmitted(assignment.id)}
                    style={{ backgroundColor: '#ff9800', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', marginRight: '5px' }}
                  >
                    Submit
                  </button>
                )}
                <button 
                  onClick={() => deleteAssignment(assignment.id)}
                  style={{ backgroundColor: '#f44336', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;