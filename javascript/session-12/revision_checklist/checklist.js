let checklist = document.getElementById("checklist");
let loadbtn = document.getElementById("loadbtn");
let message = document.getElementById("message");

loadbtn.addEventListener("click",function () {

    message.textContent = "Loading checklist...";
    checklist.innerHTML = "";

    fetch("https://jsonplaceholder.typicode.com/todos?userId=3")

        .then(function (response) {

            if (!response.ok) {
                throw new Error(
                    `Could not load checklist (status ${response.status})`
                );
            }

            return response.json();
        })

        .then(function (data) {

            checklist.innerHTML = "";

            data.slice(0, 10).forEach(function (todo) {

                let li = document.createElement("li");

                li.textContent = `${todo.title} - ${
                    todo.completed ? "Done" : "Pending"
                }`;

                checklist.appendChild(li);

            });

            message.textContent = "Checklist loaded successfully!";

        })

        .catch(function (error) {
             message.textContent = error.message;
        });

});


//task 3

let taskform = document.getElementById("taskform");
let tasktitle = document.getElementById("tasktitle");

taskform.addEventListener("submit", function (event) {

    event.preventDefault();

    let title = tasktitle.value.trim();

    if (title === "") {
        message.textContent = "Please enter a task!";
        return;
    }

    message.textContent = "Saving task...";

    fetch("https://jsonplaceholder.typicode.com/todos", {

        method: "POST",

        headers: {
            "Content-Type": "application/json; charset=UTF-8"
        },

        body: JSON.stringify({
            title: title,
            completed: false,
            userId: 3
        })

    })

        .then(function (response) {

            if (!response.ok) {
                throw new Error(
                    `Could not save task (status ${response.status})`
                );
            }

            return response.json();

        })

        .then(function (data) {

            message.textContent = `Saved with id ${data.id}`;

            let li = document.createElement("li");

            li.textContent = `${data.title} - Pending`;

            checklist.appendChild(li);

            tasktitle.value = "";

        })

        .catch(function (error) {

            message.textContent = error.message;

        });

});

//task 4

let allbtn = document.getElementById("allbtn");
let donebtn = document.getElementById("donebtn");
let pendingbtn = document.getElementById("pendingbtn");

let tasks = [];

function displayTasks(filter) {

    checklist.innerHTML = "";

    let count = 0;

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        if (
            filter === "all" ||
            (filter === "done" && task.completed) ||
            (filter === "pending" && !task.completed)
        ) {

            const li = document.createElement("li");

            li.textContent = `${task.title} - ${
                task.completed ? "Done" : "Pending"
            }`;

            checklist.appendChild(li);

            count++;
        }
    }

    message.textContent = `Showing ${count} tasks`;
}

function updateCounts() {

    let doneCount = 0;
    let pendingCount = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed) {
            doneCount++;
        } else {
            pendingCount++;
        }
    }

    allbtn.textContent = `All (${tasks.length})`;
    donebtn.textContent = `Done (${doneCount})`;
    pendingbtn.textContent = `Pending (${pendingCount})`;
}

allbtn.addEventListener("click", function () {

    displayTasks("all");

});

donebtn.addEventListener("click", function () {

    displayTasks("done");

});

pendingbtn.addEventListener("click", function () {

    displayTasks("pending");

});