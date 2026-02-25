const UI = {
  taskList: document.getElementById("taskList"),
  totalEl: document.getElementById("totalTasks"),
  activeEl: document.getElementById("activeTasks"),
  completedEl: document.getElementById("completedTasks"),

  renderTasks(tasks, filter) {
    let filtered = tasks;
    if (filter === "active") filtered = tasks.filter(t => !t.completed);
    if (filter === "completed") filtered = tasks.filter(t => t.completed);

    this.taskList.innerHTML = filtered.map(task => `
      <li class="task-item ${task.completed ? "completed" : ""}" data-id="${task.id}">
        <div>
          <input type="checkbox" ${task.completed ? "checked" : ""} />
          <span class="task-text">${task.text}</span>
        </div>
        <button class="delete-btn">❌</button>
      </li>
    `).join("");

    this.updateStats(tasks);
  },

  updateStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    this.totalEl.textContent = total;
    this.completedEl.textContent = completed;
    this.activeEl.textContent = active;
  }
};