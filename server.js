const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const tasks = [
  { task_id: 'TSK-001', employee_name: 'Abhi Pandey', task_title: 'task1', completed: true },
  { task_id: 'TSK-002', employee_name: 'Anjali Singh', task_title: 'task2', completed: false },
];

app.post('/api/tasks', (req, res) => {
  const { taskId, employeeName, taskTitle, completed } = req.body;

  if (!taskId || !employeeName || !taskTitle || typeof completed !== 'boolean') {
    return res.status(400).json({ message: 'Invalid task payload.' });
  }

  const existingTask = tasks.find((task) => task.task_id === taskId);
  if (existingTask) {
    return res.status(409).json({ message: 'Task ID already exists.' });
  }

  const newTask = {
    task_id: taskId,
    employee_name: employeeName,
    task_title: taskTitle,
    completed,
  };

  tasks.push(newTask);
  console.log(`Added local task ${taskId}.`);
  console.table(tasks);

  res.status(200).json({ message: '1 row affected.' });
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.use(express.static(__dirname));

const port = 3000;
app.listen(port, () => {
  console.log(`Backend listening loop active on link address: http://localhost:${port}`);
});
