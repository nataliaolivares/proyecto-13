
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const template = document.querySelector('#task-template').content;
const fragment = document.createDocumentFragment();


let tasks = {};

// ===== 2. Carga inicial =====
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('tasks')) {
    tasks = JSON.parse(localStorage.getItem('tasks'));
  }
  renderTasks();
});

// ===== 3. Evento submit + validación =====
form.addEventListener('submit', (event) => {
  event.preventDefault();
  setTasks();
});

const setTasks = () => {
  // Validar que no esté vacío ni solo espacios
  if (input.value.trim() === '') {
    alert('Por favor escribe una tarea, el campo no puede estar vacío.');
    return;
  }

  // ===== 4. Crear objeto tarea =====
  const task = {
    id: Date.now(),          // identificador único basado en fecha/tiempo
    text: input.value.trim(),
    state: false             // false = pendiente, true = completada
  };

  tasks[task.id] = task;     // se almacena en el objeto de tareas
  form.reset();              // limpia el formulario
  input.focus();

  renderTasks();
};

// ===== 5. Pintar tareas =====
const renderTasks = () => {
  // Guardar en localStorage cada vez que se actualizan los datos
  localStorage.setItem('tasks', JSON.stringify(tasks));

  // Si no hay tareas, mostrar mensaje
  if (Object.values(tasks).length === 0) {
    taskList.innerHTML = `<div class="empty">No hay tareas pendientes</div>`;
    return;
  }

  // Limpiar la lista
  taskList.innerHTML = '';

  Object.values(tasks).forEach((task) => {
    const clone = template.cloneNode(true);

    // Insertar el texto en el párrafo
    clone.querySelector('p').textContent = task.text;

    // Asignar dataset.id a las acciones (botones)
    const btnToggle = clone.querySelector('[data-action="toggle"]');
    const btnDelete = clone.querySelector('[data-action="delete"]');
    btnToggle.dataset.id = task.id;
    btnDelete.dataset.id = task.id;

    // Estado completado: cambia color de fondo y botón check/deshacer
    if (task.state) {
      clone.querySelector('.task').classList.add('completed');
      btnToggle.textContent = 'Undo';
    }

    fragment.appendChild(clone);
  });

  // Agregar los nodos al DOM
  taskList.appendChild(fragment);
};

// ===== 6. Acciones: eliminar y completar/deshacer (delegación de eventos) =====
taskList.addEventListener('click', (event) => {
  const action = event.target.dataset.action;
  const id = event.target.dataset.id;

  if (!action) return;

  if (action === 'delete') {
    delete tasks[id];                 // borra la tarea correspondiente del objeto
  }

  if (action === 'toggle') {
    tasks[id].state = !tasks[id].state; // alterna true / false
  }

  renderTasks();
});