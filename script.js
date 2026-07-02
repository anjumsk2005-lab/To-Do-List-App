window.onload = function () {
    loadTasks();
};

function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(task, false);

    input.value = "";

    saveTasks();
    updateTaskCount();
}

function createTask(task, completed) {

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = task;

    if (completed) {
        span.style.textDecoration = "line-through";
        span.style.color = "green";
    }

    span.onclick = function () {

        if (span.style.textDecoration == "line-through") {
            span.style.textDecoration = "none";
            span.style.color = "black";
        } else {
            span.style.textDecoration = "line-through";
            span.style.color = "green";
        }

        saveTasks();
    };

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.onclick = function () {

        let newTask = prompt("Edit Task", span.innerText);

        if (newTask != null && newTask.trim() != "") {
            span.innerText = newTask;
            saveTasks();
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
        updateTaskCount();
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (item) {

        tasks.push({
            text: item.querySelector("span").innerText,
            completed: item.querySelector("span").style.textDecoration == "line-through"
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {

        createTask(task.text, task.completed);

    });

    updateTaskCount();
}

function searchTask() {

    let value = document.getElementById("searchTask").value.toLowerCase();

    let list = document.querySelectorAll("#taskList li");

    list.forEach(function (item) {

        let text = item.querySelector("span").innerText.toLowerCase();

        if (text.includes(value)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }

    });

}

function updateTaskCount() {

    let total = document.querySelectorAll("#taskList li").length;

    document.getElementById("taskCount").innerText =
            "Total Tasks : " + total;
}

function clearAll() {

    if (confirm("Delete all tasks?")) {

        document.getElementById("taskList").innerHTML = "";

        localStorage.removeItem("tasks");

        updateTaskCount();
    }

}