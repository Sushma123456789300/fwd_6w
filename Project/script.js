const taskForm = document.getElementById('taskForm');
const tasksContainer = document.getElementById('tasksContainer');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
displayTasks();

taskForm.addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const description = document.getElementById('description').value.trim();
  const dueDate = document.getElementById('dueDate').value;

  const task = {
    id: Date.now(),
    title,
    subject,
    description,
    dueDate
  };

  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  displayTasks();
  taskForm.reset();
});

// Display tasks
function displayTasks() {
  tasksContainer.innerHTML = '';
  if (tasks.length === 0) {
    tasksContainer.innerHTML = '<p>No tasks yet. Add one above!</p>';
    return;
  }

  tasks.forEach(task => {
    const div = document.createElement('div');
    div.classList.add('task');

    // subject color based on first letter
    const colors = ['#4e73df', '#6f42c1', '#1cc88a', '#e74a3b', '#f6c23e'];
    const color = colors[(task.subject.charCodeAt(0) + task.title.charCodeAt(0)) % colors.length];

    div.innerHTML = `
      <button onclick="deleteTask(${task.id})">✖</button>
      <span class="subject-tag" style="background:${color}">${task.subject}</span>
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <p class="due">📅 Due: ${task.dueDate}</p>
    `;
    tasksContainer.appendChild(div);
  });
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  displayTasks();
}
