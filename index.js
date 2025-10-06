// index.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const students = [
  { id: 1, name: 'Alice', course: 'BSIT' },
  { id: 2, name: 'Ben',   course: 'BSCS' },
  { id: 3, name: 'Cara',  course: 'BSIT' },
];

// Get all students
app.get('/students', (req, res) => {
  res.json(students);
});

// Get student by ID
app.get('/students/:id', (req, res) => {
  const s = students.find(stu => String(stu.id) === req.params.id);
  if (!s) return res.status(404).json({ error: 'Student not found' });
  res.json(s);
});

// Filter by course
app.get('/students/filter', (req, res) => {
  const { course = '' } = req.query;
  const filtered = students.filter(s => s.course.toLowerCase() === course.toLowerCase());
  res.json(filtered);
});

// Start server
app.listen(5000, () => {
  console.log('✅ Server running at http://localhost:5000');
});
