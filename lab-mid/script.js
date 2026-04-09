let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Event Listeners
document.getElementById("addBtn").addEventListener("click", addTask);
document.getElementById("searchInput").addEventListener("keyup", searchTask);
document.getElementById("modeToggle").addEventListener("click", toggleMode);
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks(filteredTasks = tasks) {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    let completedCount = 0;

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.done) {
            li.classList.add("completed");
            completedCount++;
        }

        li.innerHTML = `
            <span onclick="toggleTask(${index})">
                ${task.text} ${task.date ? `(${task.date})` : ""}
            </span>
            <div>
                <button onclick="editTask(${index})">✏️</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        list.appendChild(li);
    });

    document.getElementById("total").innerText = tasks.length;
    document.getElementById("completed").innerText = completedCount;

    updateProgress();
}

// Add Task
function addTask() {
    const text = document.getElementById("taskInput").value.trim();
    const date = document.getElementById("dateInput").value;

    if (!text) return alert("Enter a task!");

    tasks.push({ text, date, done: false });
    saveTasks();
    renderTasks();

    taskInput.value = "";
    dateInput.value = "";
}

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Toggle Complete
function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    renderTasks();
}

// Edit Task
function editTask(index) {
    const newTask = prompt("Edit task:", tasks[index].text);
    if (newTask !== null && newTask.trim() !== "") {
        tasks[index].text = newTask.trim();
        saveTasks();
        renderTasks();
    }
}

// Search
function searchTask() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();

    const filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(keyword)
    );

    renderTasks(filtered);
}

// Dark Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Progress Bar
function updateProgress() {
    let completed = tasks.filter(t => t.done).length;
    let percent = tasks.length ? (completed / tasks.length) * 100 : 0;

    document.getElementById("progress").style.width = percent + "%";
}

// Initial Load
renderTasks();