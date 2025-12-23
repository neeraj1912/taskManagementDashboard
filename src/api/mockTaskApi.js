// Simple in-memory mock "database"
let tasksDb = [
  { id: 1, title: "Prepare interview notes", status: "Pending" },
  { id: 2, title: "Review pull requests", status: "Completed" },
  { id: 3, title: "Plan sprint backlog", status: "Pending" }
];

let nextId = 4;

const simulateDelay = (result, delay = 400) =>
  new Promise((resolve) => setTimeout(() => resolve(result), delay));

export const fetchTasksApi = () => {
  return simulateDelay([...tasksDb]);
};

export const addTaskApi = (task) => {
  const newTask = { id: nextId++, ...task };
  tasksDb = [newTask, ...tasksDb];
  return simulateDelay(newTask);
};

export const updateTaskApi = (id, updates) => {
  tasksDb = tasksDb.map((t) => (t.id === id ? { ...t, ...updates } : t));
  const updated = tasksDb.find((t) => t.id === id);
  return simulateDelay(updated);
};

export const deleteTaskApi = (id) => {
  tasksDb = tasksDb.filter((t) => t.id !== id);
  return simulateDelay({ id });
};