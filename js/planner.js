
const subjectInput = document.getElementById("subjectInput");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const priorityInput = document.getElementById("priorityInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = [];
function displayTask(taskData) {

    const newTask = document.createElement("tr");

    let priorityColor = "";

    if (taskData.priority === "High") {
    priorityColor = "high";
} else if (taskData.priority === "Medium") {
    priorityColor = "medium";
} else {
    priorityColor = "low";
}

   newTask.innerHTML = `
    <td class="subject-cell">${taskData.subject}</td>

    <td>${taskData.task}</td>

    <td>${new Date(taskData.dueDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    })}</td>

    <td>
        <span class="${priorityColor}">
            ${taskData.priority}
        </span>
    </td>

    <td>
        <input
            type="checkbox"
            class="task-checkbox"
            ${taskData.completed ? "checked" : ""}
        >
    </td>

    <td>
        <button class="delete-btn">✕</button>
    </td>
`;

    taskList.appendChild(newTask);
   const checkBox = newTask.querySelector(".task-checkbox");

   const deleteBtn = newTask.querySelector(".delete-btn");

   checkBox.addEventListener("change", function () {

    taskData.completed = checkBox.checked;

    localStorage.setItem("studyTasks", JSON.stringify(tasks));

});

deleteBtn.addEventListener("click", function () {

    newTask.remove();

    tasks = tasks.filter(function(item) {
        return item.id !== taskData.id;
    });

    localStorage.setItem("studyTasks", JSON.stringify(tasks));

});

}

addTaskBtn.addEventListener("click", function () {

    const subject = subjectInput.value;
    const task = taskInput.value;
    const dueDate = dateInput.value;
    
    const priority = priorityInput.value;
    


    if (subject === "" || task === "" || dueDate === "") {
        alert("Please fill all the fields.");
        return;
    }
    const newTaskObject = {
    id: Date.now(),
    subject: subject,
    task: task,
    dueDate: dueDate,
    priority: priority,
    completed:false
};

tasks.push(newTaskObject);

localStorage.setItem("studyTasks", JSON.stringify(tasks));
displayTask(newTaskObject);   
subjectInput.value = "";
taskInput.value = "";
dateInput.value = "";
priorityInput.value = "High";

subjectInput.focus();

  

});

const savedTasks = JSON.parse(localStorage.getItem("studyTasks"));

if (savedTasks) {

    tasks = savedTasks;

    tasks.forEach(function(task) {
        displayTask(task);
    });

}