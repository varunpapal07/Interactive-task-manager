class TaskManager {
  constructor() {
    this.tasks = Storage.load();
    this.filter = "all";

    this.form = document.getElementById("taskForm");
    this.input = document.getElementById("taskInput");
    this.clearBtn = document.getElementById("clearCompleted");
    this.themeBtn = document.getElementById("toggleTheme");
    this.filterBtns = document.querySelectorAll(".filters button");

    this.init();
  }

  init() {
    UI.renderTasks(this.tasks, this.filter);
    this.addEvents();
  }

  addEvents() {
    // Add task
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = this.input.value.trim();
      if (!text) {
        alert("Task cannot be empty!");
        return;
      }
      this.addTask(text);
      this.input.value = "";
    });

    // Task list click (delete / toggle)
    UI.taskList.addEventListener("click", (e) => {
      const li = e.target.closest(".task-item");
      if (!li) return;
      const id = Number(li.dataset.id);

      if (e.target.classList.contains("delete-btn")) {
        this.deleteTask(id);
      } else if (e.target.type === "checkbox") {
        this.toggleTask(id);
      }
    });

    // Filters
    this.filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        this.filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.filter = btn.dataset.filter;
        UI.renderTasks(this.tasks, this.filter);
      });
    });

    // Clear completed
    this.clearBtn.addEventListener("click", () => {
      this.tasks = this.tasks.filter(t => !t.completed);
      this.saveAndRender();
    });

    // Theme toggle
    this.themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    });
  }

  addTask(text) {
    const task = {
      id: generateId(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    this.saveAndRender();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveAndRender();
  }

  toggleTask(id) {
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this.saveAndRender();
  }

  saveAndRender() {
    Storage.save(this.tasks);
    UI.renderTasks(this.tasks, this.filter);
  }
}

// Init app
const app = new TaskManager();