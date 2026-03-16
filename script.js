// Select DOM elements
const input = document.getElementById("task-input");
const addButton = document.getElementById("add-button");
const taskList = document.getElementById("task-list");

// Function to add a new task
function addTask() {
    const taskText = input.value.trim(); // Get text from input

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const task = document.createElement("li");
    task.textContent = taskText;

    // Button to remove task
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");

    // Add remove functionality
    removeBtn.addEventListener("click", () => {
        taskList.removeChild(task);
    });

    // Toggle completed on click
    task.addEventListener("click", () => {
        task.classList.toggle("completed");
    });

    // Add the remove button to the task
    task.appendChild(removeBtn);

    // Add the task to the list
    taskList.appendChild(task);

    // Clear the input field
    input.value = "";
}

// Add event listener to the "Add Task" button
addButton.addEventListener("click", addTask);

// Optional: allow adding task by pressing Enter key
input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});