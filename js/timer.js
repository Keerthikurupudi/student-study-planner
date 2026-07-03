const timer = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const sessionMessage = document.getElementById("sessionMessage");

let minutes = 25;
let seconds = 0;

let timerInterval = null;
let isRunning = false;

function updateTimer(){

    let displayMinutes = String(minutes).padStart(2,"0");
    let displaySeconds = String(seconds).padStart(2,"0");

    timer.textContent = `${displayMinutes}:${displaySeconds}`;

}

updateTimer();
function startTimer(){

    if(isRunning) return;

    isRunning = true;

    timerInterval = setInterval(function(){

        if(seconds === 0){

            if(minutes === 0){

    clearInterval(timerInterval);

    isRunning = false;

    sessionMessage.textContent =
    "🎉 Session Complete! Take a short break.";

    return;

}

            minutes--;
            seconds = 59;

        }

        else{

            seconds--;

        }

        updateTimer();

    },1000);

}
startBtn.addEventListener("click", startTimer);

pauseBtn.addEventListener("click", function(){

    clearInterval(timerInterval);

    isRunning = false;

});

resetBtn.addEventListener("click", function(){

    clearInterval(timerInterval);

    isRunning = false;

    minutes = 25;

    seconds = 0;

    updateTimer();
    sessionMessage.texxtContent="" ;

}); 


