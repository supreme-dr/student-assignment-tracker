const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Our "database" for now (just an array in memory)
let assignments = [
  { id: 1, title: "Math Homework", dueDate: "2026-05-15", submitted: false },
  { id: 2, title: "Science Project", dueDate: "2026-05-20", submitted: false },
];

// Welcome route
app.get('/', (req, res) => {
  res.send('✅ Student Tracker API is running');
});

// CREATE - Add a new assignment
app.post('/api/assignments', (req, res) => {
  const { title, dueDate } = req.body;
  
  if (!title || !dueDate) {
    return res.status(400).json({ error: "Title and due date required" });
  }
  
  const newAssignment = {
    id: assignments.length + 1,
    title,
    dueDate,
    submitted: false,
  };
  
  assignments.push(newAssignment);
  res.status(201).json(newAssignment);
});

// READ - Get all assignments
app.get('/api/assignments', (req, res) => {
  res.json(assignments);
});

// UPDATE - Mark an assignment as submitted
app.patch('/api/assignments/:id/submit', (req, res) => {
  const id = parseInt(req.params.id);
  const assignment = assignments.find(a => a.id === id);
  
  if (!assignment) {
    return res.status(404).json({ error: "Assignment not found" });
  }
  
  assignment.submitted = true;
  res.json(assignment);
});

// DELETE - Remove an assignment
app.delete('/api/assignments/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const assignmentIndex = assignments.findIndex(a => a.id === id);
  
  if (assignmentIndex === -1) {
    return res.status(404).json({ error: "Assignment not found" });
  }
  
  assignments.splice(assignmentIndex, 1);
  res.json({ message: "Assignment deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});