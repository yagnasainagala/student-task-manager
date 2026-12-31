
function addTask() {

    // Get input value
    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    // Check empty input
    if (task === "") {
        alert("Please enter a task");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create task text
    let taskText = document.createElement("span");

    taskText.textContent = task;

    taskText.className = "task-text";

    // Create complete button
    let completeBtn = document.createElement("button");

    completeBtn.textContent = "Complete";

    completeBtn.className = "complete-btn";

    completeBtn.onclick = function () {

        taskText.classList.toggle("completed");

        if (taskText.classList.contains("completed")) {
            completeBtn.textContent = "Undo";
        } else {
            completeBtn.textContent = "Complete";
        }

        updateCount();
    };

    // Create delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {

        li.remove();

        updateCount();
    };

    // Add elements to list
    li.appendChild(taskText);

    li.appendChild(completeBtn);

    li.appendChild(deleteBtn);

    // Display task
    document.getElementById("taskList").appendChild(li);

    // Clear input
    input.value = "";

    updateCount();
}


// Update task counts
function updateCount() {

    let tasks = document.querySelectorAll("#taskList li");

    let completed = document.querySelectorAll(
        "#taskList .completed"
    );

    let total = tasks.length;

    let pending = total - completed.length;

    document.getElementById("taskCount").textContent =
        "Total Tasks: " + total;

    document.getElementById("pendingCount").textContent =
        "Pending Tasks: " + pending;
}


// Add task using Enter key
document.getElementById("taskInput").addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {
            addTask();
        }

    }
);
