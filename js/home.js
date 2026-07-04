const todayTaskBox = document.getElementById("todayTaskBox");
const homeTotalTasks = document.getElementById("homeTotalTasks");
const homeCompletedTasks = document.getElementById("homeCompletedTasks");
const homePendingTasks = document.getElementById("homePendingTasks");
const homeTodayTasks = document.getElementById("homeTodayTasks");

const tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

const currentDate = new Date();

const year = currentDate.getFullYear();
const month = String(currentDate.getMonth() + 1).padStart(2, "0");
const day = String(currentDate.getDate()).padStart(2, "0");

const today = `${year}-${month}-${day}`;
const todaysTasks = tasks.filter(function(task) {

    return task.dueDate === today && !task.completed;

});

if (todaysTasks.length === 0) {

    todayTaskBox.innerHTML = `
        <p>No tasks for today..</p>
    `;

} else {

    todayTaskBox.innerHTML = "";

    todaysTasks.forEach(function(task) {

        let priorityText = "";
let priorityClass = "";

if (task.priority === "High") {
    priorityText = "Focus";
    priorityClass = "focus";
} else if (task.priority === "Medium") {
    priorityText = "Soon";
    priorityClass = "soon";
} else {
    priorityText = "Flexible";
    priorityClass = "flexible";
}

todayTaskBox.innerHTML += `
<div class="today-task-card">

    <span class="task-subject">${task.subject}</span>

    <span class="task-name">${task.task}</span>

    <span class="${priorityClass}">
        ● ${priorityText}
    </span>

</div>
`;

    });

}

const totalTasks = tasks.length;

const completedTasks = tasks.filter(function(task) {
    return task.completed;
}).length;

const pendingTasks = totalTasks - completedTasks;

const todayTasks = todaysTasks.length;

homeTotalTasks.textContent = totalTasks;
homeCompletedTasks.textContent = completedTasks;
homePendingTasks.textContent = pendingTasks;
homeTodayTasks.textContent = todayTasks;


