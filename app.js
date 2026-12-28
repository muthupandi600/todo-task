const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');
let tasks = [];

// load saved tasks
try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks'));
  if (Array.isArray(saved)) tasks = saved;
} catch (error) {
  message.textContent = 'Could not load saved tasks.';
}

// save tasks
function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

// show tasks on screen
function render() {
  list.replaceChildren();
  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    row.textContent = text + ' ';
    const button = document.createElement('button');
    button.textContent = 'Delete';
    button.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
    };
    row.appendChild(button);
    list.appendChild(row);
  });
}

// add a task
form.onsubmit = (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    message.textContent = 'Please type a task.';
    return;
  }
  tasks.push(text);
  save();
  render();
  input.value = '';
  message.textContent = '';
};

render();