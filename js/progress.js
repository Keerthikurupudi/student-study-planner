const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completionPercent = document.getElementById("completionPercent");
const circlePercentage = document.getElementById("circlePercentage");
const progressCircle = document.getElementById("progressCircle");
const insightText = document.getElementById("insightText");
const quoteText = document.getElementById("quoteText");

const tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

const total = tasks.length;

const completed = tasks.filter(function(task) {
    return task.completed === true;
}).length;

const pending = total - completed;

let percentage = 0;

if (total > 0) {
    percentage = Math.round((completed / total) * 100);
}

totalTasks.textContent = total;

completedTasks.textContent = completed;

pendingTasks.textContent = pending;

completionPercent.textContent = percentage + "%";

circlePercentage.textContent = percentage + "%";

const degree = percentage * 3.6;

let progressColor = "";

if (percentage < 40) {
    progressColor = "#ef4444";
}
else if (percentage < 70) {
    progressColor = "#f59e0b";
}
else {
    progressColor = "#22c55e";
}

progressCircle.style.background = `conic-gradient(
    ${progressColor} ${degree}deg,
    #e5e7eb ${degree}deg
)`;

circlePercentage.style.color = progressColor;

if (percentage === 0) {

    insightText.textContent =
        "Your study journey starts with one task. Let's begin today!";

}
else if (percentage < 40) {

    insightText.textContent =
        "Good start! Stay consistent and you'll see great results.";

}
else if (percentage < 70) {

    insightText.textContent =
        "You're making steady progress. Keep pushing forward!";

}
else if (percentage < 100) {

    insightText.textContent =
        "Excellent work! You're very close to completing all your tasks.";

}
else {

    insightText.textContent =
        "Outstanding! Every study task is completed. Keep up the amazing work! 🎉";

}

const quotes = [

    "Effort makes you. You will regret someday if you don't do your best now. — Jungkook",

    "Don't be trapped in someone else's dream. — SUGA",

    "The only time you should look back is to see how far you've come. — BTS",

    "Dream, though your beginnings may be humble, may the end be prosperous. — BTS",

    "Those who keep trying without giving up are the ones who succeed. — BTS",

    "Life is more beautiful knowing that we've taken a loan on death. — RM",

    "Your presence can give happiness. I hope you remember that. — Jin",

    "Don't be afraid. Don't worry yourself. The end and the beginning are connected. — BTS",

    "Believe in your own path, even if it's slower than others'. — BTS",

    "The dawn before the sunrise is always the darkest. — BTS"

];

const randomIndex = Math.floor(Math.random() * quotes.length);

quoteText.textContent = quotes[randomIndex];