
const TASKS_KEY = "tasks";

// Simulate API response delay
function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Read tasks from localStorage
function readTasks() {
  try {
    return JSON.parse(localStorage.getItem(TASKS_KEY)) || [];
  } catch {
    return [];
  }
}

// Save tasks to localStorage
function saveTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

// Get all tasks
export async function getTasks() {
  await delay();

  return readTasks();
}

// Create a new task
export async function createTask(data) {
  await delay();

  const tasks = readTasks();

  const newTask = {
    ...data,
    id: data.id || Date.now().toString(),
  };

  tasks.push(newTask);
  saveTasks(tasks);

  return newTask;
}

// Update an existing task
export async function updateTask(id, data) {
  await delay();

  const tasks = readTasks();

  const updatedTasks = tasks.map((task) =>
    String(task.id) === String(id)
      ? { ...task, ...data }
      : task
  );

  saveTasks(updatedTasks);

  return updatedTasks.find(
    (task) => String(task.id) === String(id)
  );
}

// Delete a task
export async function deleteTask(id) {
  await delay();

  const tasks = readTasks();

  const updatedTasks = tasks.filter(
    (task) => String(task.id) !== String(id)
  );

  saveTasks(updatedTasks);

  return { success: true };
}
