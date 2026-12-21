
interface Task {
    id: number;
    title: string;
    completed: boolean;
}

let tasks: Task[] = [];

const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const addButton = document.getElementById("addButton") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;

function displayTasks(): void {
    taskList.innerHTML = "";

    tasks.forEach((task: Task) => {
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

function addTask(): void {
    const title: string = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask: Task = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    taskInput.value = "";

    displayTasks();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (event: KeyboardEvent) => {
    if (event.key === "Enter") {
        addTask();
    }
});
