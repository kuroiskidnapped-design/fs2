const express = require("express");
const app = express();
app.use(express.json());                       // parse JSON body

let teachers = [];
let nextId = 1;

const valid = t => t.name && t.department && t.experience !== undefined && t.email;

app.post("/teachers", (req, res) => {
  if (!valid(req.body)) return res.status(400).json({ error: "name, department, experience, email are required" });
  const t = { id: nextId++, ...req.body };
  teachers.push(t);
  res.status(201).json({ message: "Teacher added successfully", teacher: t });
});

app.get("/teachers", (req, res) => res.json({ message: "All teachers fetched", teachers }));

app.get("/teachers/:id", (req, res) => {
  const t = teachers.find(x => x.id == req.params.id);
  if (!t) return res.status(404).json({ error: "Teacher not found" });
  res.json({ message: "Teacher fetched", teacher: t });
});

app.put("/teachers/:id", (req, res) => {
  const t = teachers.find(x => x.id == req.params.id);
  if (!t) return res.status(404).json({ error: "Teacher not found" });
  Object.assign(t, req.body);
  res.json({ message: "Teacher updated successfully", teacher: t });
});

app.delete("/teachers/:id", (req, res) => {
  const i = teachers.findIndex(x => x.id == req.params.id);
  if (i === -1) return res.status(404).json({ error: "Teacher not found" });
  teachers.splice(i, 1);
  res.json({ message: "Teacher deleted successfully" });
});

app.use((err, req, res, next) => res.status(400).json({ error: "Invalid request" }));  // bad JSON etc.

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
// Setup: npm install express   Run: node q13_teachers_api.js
