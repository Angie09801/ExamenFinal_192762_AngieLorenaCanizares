function showMessage() {

    document.getElementById("message").innerHTML =
        "Start organizing your tasks and improve your productivity!";
}

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {

            alert("Task completed!");
            li.classList.add("completed");

        } else {

            li.classList.remove("completed");
        }
    });

    li.appendChild(checkbox);

    li.appendChild(
        document.createTextNode(" " + taskInput.value + " ")
    );

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {

        li.remove();

        document.getElementById("taskCounter").textContent =
            taskList.children.length;
    };

    li.appendChild(deleteButton);

    taskList.appendChild(li);

    document.getElementById("taskCounter").textContent =
        taskList.children.length;

    taskInput.value = "";
}