const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let assignments = [
  { id: 1, title: "Test", dueDate: "2026-05-15", submitted: false }
];

app.get('/api/assignments', (req, res) => {
  res.json(assignments);
});

app.post('/api/assignments', (req, res) => {
  const newAssignment = {
    id: assignments.length + 1,
    title: req.body.title,
    dueDate: req.body.dueDate,
    submitted: false
  };
  assignments.push(newAssignment);
  res.json(newAssignment);
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));