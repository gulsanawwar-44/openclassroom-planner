const STORAGE_KEY = "openclassroom-planner.tasks.v1";
const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const dateInput = document.querySelector("#task-date");
const categoryInput = document.querySelector("#task-category");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#task-count");
const searchInput = document.querySelector("#search");
const filterInput = document.querySelector("#filter");

function loadTasks() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value.filter(task => task && typeof task.id === "string" && typeof task.title === "string") : [];
  } catch { return []; }
}
let tasks = loadTasks();
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function render() {
  const query = searchInput.value.trim().toLowerCase();
  const filter = filterInput.value;
  const visible = tasks.filter(task => {
    const matchesText = task.title.toLowerCase().includes(query) || task.category.toLowerCase().includes(query);
    const matchesFilter = filter === "all" || (filter === "done" ? task.done : !task.done);
    return matchesText && matchesFilter;
  });
  list.replaceChildren();
  visible.forEach(task => {
    const item = document.createElement("li");
    item.className = `task${task.done ? " completed" : ""}`;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"; checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as ${task.done ? "not completed" : "completed"}`);
    checkbox.addEventListener("change", () => { task.done = checkbox.checked; saveTasks(); render(); });
    const main = document.createElement("div"); main.className = "task-main";
    const taskTitle = document.createElement("div"); taskTitle.className = "task-title"; taskTitle.textContent = task.title;
    const meta = document.createElement("div"); meta.className = "task-meta";
    meta.textContent = task.date ? `${task.category} · Due ${task.date}` : task.category;
    main.append(taskTitle, meta);
    const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = task.done ? "Done" : task.category;
    const remove = document.createElement("button"); remove.className = "delete"; remove.type = "button"; remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${task.title}`);
    remove.addEventListener("click", () => { tasks = tasks.filter(entry => entry.id !== task.id); saveTasks(); render(); });
    item.append(checkbox, main, tag, remove); list.append(item);
  });
  const remaining = tasks.filter(task => !task.done).length;
  count.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} · ${remaining} to do`;
  emptyState.hidden = visible.length > 0;
  emptyState.textContent = tasks.length ? "No matching tasks. Try another search or filter." : "No tasks yet. Add your first task above.";
}
form.addEventListener("submit", event => {
  event.preventDefault(); const title = titleInput.value.trim(); if (!title) return;
  tasks.unshift({id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`, title, date: dateInput.value, category: categoryInput.value, done: false});
  saveTasks(); form.reset(); titleInput.focus(); render();
});
searchInput.addEventListener("input", render); filterInput.addEventListener("change", render); render();