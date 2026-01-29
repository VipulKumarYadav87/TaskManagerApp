const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ---- MOCK USER ----
const USER = {
  email: "vipul@gmail.com",
  password: "123456",
  token: "mock-jwt-token-123",
};

// ---- LOGIN API ----
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === USER.email && password === USER.password) {
    return res.json({
      token: USER.token,
      user: { email },
    });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

// ---- TASK DATA ----
let tasks = [
  { id: 1, title: "Task One", status: "pending", remarks: "" },
  { id: 2, title: "Task Two", status: "completed", remarks: "" },
];

// ---- FETCH TASKS ----
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ---- UPDATE TASK ----
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { status, remarks } = req.body;

  const task = tasks.find(t => t.id === Number(id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.status = status;
  task.remarks = remarks;

  res.json(task);
});

// ---- START SERVER ----
app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
