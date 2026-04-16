function addTask() {
    let input = document.getElementById("int");
    let task = input.value;
    if (task === "") {
        alert("Please enter a task");
        return;
    }
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = task;
    span.onclick = function () {
        span.classList.toggle("completed");
    };
    li.appendChild(span);
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function () {
        let newTask = prompt("Edit your task:", span.textContent);

        if (newTask !== null && newTask !== "") {
            span.textContent = newTask;
        }
    };
    li.appendChild(editBtn);
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
        li.remove();
    };
    li.appendChild(delBtn);
    document.getElementById("list").appendChild(li);
    input.value = "";
}