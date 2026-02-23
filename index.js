const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");


addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        const li = document.createElement("li");
        li.textContent = taskText;


        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.addEventListener("click", () => {
            li.classList.toggle("done");
        });


        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove");
        removeBtn.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(doneBtn);
        li.appendChild(removeBtn);

        taskList.appendChild(li);
        taskInput.value = "";
    }
});