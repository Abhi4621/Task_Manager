document.getElementById('taskForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const taskData = {
        taskId: document.getElementById('taskId').value.trim(),
        employeeName: document.getElementById('employeeName').value.trim(),
        taskTitle: document.getElementById('taskTitle').value,
        completed: document.getElementById('completed').value === 'true'
    };

    fetch('http://localhost:3000/api/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
    })
    .then(response => response.json())
    .then(data => {
        alert('Query Transmitted Successfully: ' + data.message);
        document.getElementById('taskForm').reset();
    })
    .catch(error => {
        console.error('Connection Error:', error);
        alert('Could not establish backend communication connection channel.');
    });
});
const themeToggle = document.getElementById('themeToggle');
const root = document.body;

root.setAttribute('data-theme', 'dark');
try {
  themeToggle.textContent = 'Switch to Light';
} catch (e) {
  // ignore if toggle button is not present
}

themeToggle.addEventListener('click', () => {
  const dark = root.getAttribute('data-theme') !== 'dark';
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeToggle.textContent = dark ? 'Switch to Light' : 'Switch to Dark';
});

