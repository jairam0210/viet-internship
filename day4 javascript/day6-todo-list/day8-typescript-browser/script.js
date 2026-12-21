"use strict";
let tasks = [];
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
function displayTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = task.title;
        if (task.completed) {
            li.style.textDecoration = "line-through";
        }
        li.addEventListener("click", () => {
            task.completed = !task.completed;
            displayTasks();
        });
        taskList.appendChild(li);
    });
}
function addTask() {
    const title = taskInput.value.trim();
    if (title === "") {
        alert("Please enter a task!");
        return;
    }
    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };
    tasks.push(newTask);
    taskInput.value = "";
    displayTasks();
}
addButton.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});
