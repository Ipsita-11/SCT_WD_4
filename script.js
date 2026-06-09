function addTask(){
    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskTime = document.getElementById("taskTime");
    const taskList = document.getElementById("taskList");
    if(taskInput.value === ""){
        alert("Please enter a task");
        return;
    }
    const li = document.createElement("li");
    li.classList.add("task-item");
    li.innerHTML = `
        <strong>${taskInput.value}</strong><br>
        Date: ${taskDate.value}<br>
        Time: ${taskTime.value}
        <div class="task-buttons">
            <button class="complete-btn">Complete</button>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;
    const completeBtn = li.querySelector(".complete-btn");
    completeBtn.onclick = function(){
        li.classList.toggle("completed");
    };
    const editBtn = li.querySelector(".edit-btn");
    editBtn.onclick = function(){
        let newTask = prompt("Edit Task", taskInput.value);
        if(newTask !== null){
            li.querySelector("strong").innerText = newTask;
        }
    };
    const deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.onclick = function(){
        li.remove();
    };
    taskList.appendChild(li);
    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}