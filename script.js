
let tasks = [];
let currentFilter = "all";

const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-button");
const taskList = document.getElementById("task-list");
const completedTaskList = document.getElementById("completed-task-list");
const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");

const allFilter = document.getElementById("all-filter");
const activeFilter = document.getElementById("active-filter");
const completedFilter = document.getElementById("completed-filter");

const myTasksHeading = document.getElementById("my-tasks-heading");
const completedTasksHeading = document.getElementById("completed-tasks-heading");

// Display tasks on the page
function displayTasks() {
    taskList.innerHTML = "";
    completedTaskList.innerHTML = "";

    totalCount.textContent = tasks.length;

    completedCount.textContent = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    allFilter.classList.toggle("active", currentFilter === "all");
    activeFilter.classList.toggle("active", currentFilter === "active");
    completedFilter.classList.toggle("active", currentFilter === "completed");

    let filteredTasks = tasks.filter(function(task) {
    if (currentFilter === "active") {
        return task.completed === false;
    }

    if (currentFilter === "completed") {
        return task.completed === true;
    }

    return true;
});

    myTasksHeading.style.display =
    currentFilter === "completed" ? "none" : "block";

    completedTasksHeading.style.display =
    currentFilter === "active" ? "none" : "block";

    filteredTasks.forEach(function(task) {
        let listItem = document.createElement("li");

        let taskName = document.createElement("span");
        taskName.textContent = task.name;

        listItem.appendChild(taskName);

        if (task.completed === false) {

            // Edit button
            let editButton = document.createElement("button");
            editButton.textContent = "Edit";

            editButton.addEventListener("click", function() {
                let newTaskName = prompt("Edit your task:", task.name);

                if (newTaskName !== null && newTaskName.trim() !== "") {
                    task.name = newTaskName.trim();
                    saveTasks();
                    displayTasks();
                }
            });

            listItem.appendChild(editButton);

            // Complete button
            let completeButton = document.createElement("button");
            completeButton.textContent = "Complete";

            completeButton.addEventListener("click", function() {
                task.completed = true;
                saveTasks();
                displayTasks();
            });

            listItem.appendChild(completeButton);

            // Delete button
            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {
                tasks = tasks.filter(function(t) {
                    return t !== task;
                });

                saveTasks();
                displayTasks();
            });

            listItem.appendChild(deleteButton);

            taskList.appendChild(listItem);

        } else {
            listItem.classList.add("completed");

            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(t) {
             return t !== task;
    });

    saveTasks();
    displayTasks();
});

listItem.appendChild(deleteButton);
completedTaskList.appendChild(listItem);
        }
        
    });
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }
}

// Add a new task
function addTask() {
    let taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    let newTask = {
        name: taskName,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
}

// Add task when button is clicked
addTaskButton.addEventListener("click", function() {
    addTask();
});

// Add task when Enter is pressed
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Filter button events
allFilter.addEventListener("click", function() {
    if (currentFilter === "all") {
        currentFilter = "";
    } else {
        currentFilter = "all";
    }

    displayTasks();
});

activeFilter.addEventListener("click", function() {
    if (currentFilter === "active") {
        currentFilter = "";
    } else {
        currentFilter = "active";
    }

    displayTasks();
});

completedFilter.addEventListener("click", function() {
    if (currentFilter === "completed") {
        currentFilter = "";
    } else {
        currentFilter = "completed";
    }

    displayTasks();
});

// Load saved tasks when the page opens
loadTasks();
displayTasks();
