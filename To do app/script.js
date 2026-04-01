let tâches = [];

function loadTasks() {
    const data = localStorage.getItem("tâches");
    tâches = data ? JSON.parse(data) : [];
}

function saveTasks() {
    localStorage.setItem("tâches", JSON.stringify(tâches));
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tâches.forEach((tâche, index) => {
        const li = document.createElement("li");
        li.className = `tache-item ${tâche.completed ? 'terminer' : ''} ${tâche.status === 'Important' ? 'important' : ''}`;

        li.innerHTML = `
            <div>
                <strong>${tâche.text}</strong><br>
                <small>${tâche.date} à ${tâche.time} | ${tâche.status}</small>
            </div>
            <div class="actions">
                <button onclick="completeTask(${index})" style="background:var(--success); color:white">✔</button>
                <button onclick="deleteTask(${index})" style="background:var(--important); color:white">🗑</button>
            </div>
        `;
        taskList.appendChild(li);
    });

    updateStats();
}

function addTask(name, time, date, status) {
    if (name.trim() === "") return;

    const nouvelleTâche = {
        id: Date.now(),
        text: name.trim(),
        time: time || "--:--",
        date: date || "Non définie",
        status: status,
        completed: false
    };

    tâches.push(nouvelleTâche);
    saveTasks();
    displayTasks();
}

function completeTask(index) {
    tâches[index].completed = !tâches[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tâches.splice(index, 1);
    saveTasks();
    displayTasks();
}

function updateStats() {
    document.querySelector(".total_taches").textContent = tâches.length;
    document.querySelector(".tache_termine").textContent = tâches.filter(t => t.completed).length;
}

document.getElementById("taskForm").addEventListener("submit", function (e) {
    e.preventDefault();
    addTask(
        document.getElementById("taskName").value,
        document.getElementById("taskTime").value,
        document.getElementById("taskDate").value,
        document.getElementById("taskStatus").value
    );
    this.reset(); // Vide tout le formulaire d'un coup
});

document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
    displayTasks();
});