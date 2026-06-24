function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText === '') return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span onclick="toggleDone(this)">${taskText}</span>
    <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
  `;
  document.getElementById('taskList').appendChild(li);
  input.value = '';
}

function deleteTask(button) {
  button.parentElement.remove();
}

function toggleDone(span) {
  span.parentElement.classList.toggle('completed');
}
