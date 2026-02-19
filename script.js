var time = 60;
var score = 0;
var hitrn = 0;
runTimer();
makeBubble();
getNewHit();
function makeBubble() {
    var clutter = "";
    for (var i = 1; i <= 108; i++) {
        var rn = Math.floor(Math.random() * 10)
        clutter += `<div class="bubble">${rn}</div>`;
    }
    document.querySelector("#pbtm").innerHTML = clutter;
}
function runTimer() {

    var timer = setInterval(function () {
        if (time > 0) {
            time--;
            document.querySelector("#timerval").textContent = time;
        } else {
            clearInterval(timer);
            document.querySelector("#pbtm").innerHTML = `<div class="game-over" style="text-align:center;">
                    <h1>Game Over</h1>
                    <h2>Your Score: ${score}</h2>
                </div>`
        }
    }, 1000);
}
function getNewHit() {
    hitrn = Math.floor(Math.random() * 10);
    document.querySelector("#hitval").textContent = hitrn;
}
function IncreaseScore() {
    score += 10;
    document.querySelector("#score").textContent = score;
}
document.querySelector("#pbtm").addEventListener("click", function (dets) {
    if (!dets.target.classList.contains("bubble")) return;
    var clickedNumber = Number(dets.target.textContent);
    if (clickedNumber === hitrn) {
        IncreaseScore();
        makeBubble();
        getNewHit();
    }
});

