const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Display tasks on page load
displayTasks();


// Add Task
addBtn.addEventListener("click", () => {

    const taskText = taskInput.value.trim();

    if(taskText === "") return;

    tasks.push({
        text: taskText,
        createdAt: new Date().toISOString()
    });

    saveTasks();

    displayTasks();

    taskInput.value="";
});


// Event Delegation
taskList.addEventListener("click", (e)=>{

    const li = e.target.closest("li");
    if(!li) return;

    const index = li.dataset.index;

    // Delete
    if(e.target.classList.contains("delete")){

        tasks.splice(index,1);

        saveTasks();

        displayTasks();
    }

    // Edit
    if(e.target.classList.contains("edit")){

        let updated = prompt(
            "Edit task:",
            getTaskText(tasks[index])
        );

        if(updated !== null){

            if(typeof tasks[index] === "string"){
                tasks[index]=updated;
            }else{
                tasks[index].text=updated;
            }

            saveTasks();

            displayTasks();
        }
    }

});


// Save in localStorage
function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// Display tasks
function displayTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        li.dataset.index=index;

        const taskText = getTaskText(task);
        const taskDate = getTaskDate(task);

        li.innerHTML=`
            <div class="task-info">
                <span>${taskText}</span>
                <small>${taskDate}</small>
            </div>

            <div>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        taskList.appendChild(li);

    });

}


function getTaskText(task){

    return typeof task === "string" ? task : task.text;
}


function getTaskDate(task){

    if(typeof task === "string" || !task.createdAt){
        return "Added before date tracking";
    }

    return new Date(task.createdAt).toLocaleString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}
