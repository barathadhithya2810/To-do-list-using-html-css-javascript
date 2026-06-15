const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed
            ? "task-item completed"
            : "task-item";

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <button class="complete-btn" data-id="${task.id}">
                    ✓
                </button>

                <button class="edit-btn" data-id="${task.id}">
                    Edit
                </button>

                <button class="delete-btn" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        addTask();
    }
});

/* Event Delegation */
taskList.addEventListener("click", e => {
    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (e.target.classList.contains("complete-btn")) {
        const task = tasks.find(task => task.id === id);
        task.completed = !task.completed;
    }

    if (e.target.classList.contains("edit-btn")) {
        const task = tasks.find(task => task.id === id);

        const updatedText = prompt(
            "Edit Task:",
            task.text
        );

        if (updatedText !== null && updatedText.trim() !== "") {
            task.text = updatedText.trim();
        }
    }

    saveTasks();
    renderTasks();
});

/* Filtering */
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        filterButtons.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();
    });
});

renderTasks();