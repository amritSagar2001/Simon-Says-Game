let h3 = document.querySelector("h3");
let h4 = document.querySelector("h4");
let greenBox = document.querySelector(".green");
let redBox = document.querySelector(".red");
let yellowBox = document.querySelector(".yellow");
let blueBox = document.querySelector(".blue");
let body = document.querySelector("body");

let gameSeq = [];
let userSeq = [];

let start = false;
let level = 0;

let randomColor = function () {
    let randomNum = Math.floor(Math.random() * 4) + 1;
    if (randomNum == 1) {
        return "green";
    } else if (randomNum == 2) {
        return "red";
    } else if (randomNum == 3) {
        return "yellow";
    } else {
        return "blue";
    }
}

//starting the game
document.addEventListener("keydown", function (event) {
    if (event.code == "Space" && start == false) {
        start = true;
        level = 0;
        h4.innerText = "";
        setTimeout(function() {
            levelUp();
        },1000);
        
    }
})

function levelUp() {
    userSeq = [];
    level++;
    if (level == 11) {
        gameStop();
    } else {
        h3.innerText = `Level ${level}`;
        pattern();
    }
}

function pattern() {
    let newColor = randomColor();
    gameSeq.push(newColor);
    flash(gameSeq);
}
function flash(arrGameSeq) {
    document.querySelector(`.${arrGameSeq[arrGameSeq.length-1]}`).classList.add('whitebg');
    setTimeout(function () {
        document.querySelector(`.${arrGameSeq[arrGameSeq.length-1]}`).classList.remove('whitebg');
    }, 400);
    
}

greenBox.addEventListener("click", function () {
    if (start == true) {
        greenBox.classList.add("darkgreen");
        setTimeout (function () {
            greenBox.classList.remove("darkgreen");
        },200);
        userSeq.push("green");
        matching(userSeq, gameSeq);
    }
})
redBox.addEventListener("click", function () {
    if (start == true) {
        redBox.classList.add("darkred");
        setTimeout (function () {
            redBox.classList.remove("darkred");
        },200);
        userSeq.push("red");
        matching(userSeq, gameSeq);
    }
})
yellowBox.addEventListener("click", function () {
    if (start == true) {
        yellowBox.classList.add("darkyellow");
        setTimeout (function () {
            yellowBox.classList.remove("darkyellow");
        },200);
        userSeq.push("yellow");
        matching(userSeq, gameSeq);
    }
})
blueBox.addEventListener("click", function () {
    if (start == true) {
        blueBox.classList.add("darkblue");
        setTimeout (function () {
            blueBox.classList.remove("darkblue");
        },200);
        userSeq.push("blue");
        matching(userSeq, gameSeq);
    }
})

function matching(arrUserSeq, arrGameSeq) {
    let match = true;
    for (let i = 0; i <= arrUserSeq.length - 1; i++) {
        if (arrUserSeq[i] != arrGameSeq[i]) {
            match = false;
            break;
        }
    }
    if (match && arrUserSeq.length == arrGameSeq.length) {
        setTimeout(function() {
            levelUp();
        },1000); 
    } else if (match) {

    } else {
        gameStop();
    }
}

function gameStop() {
    start = false;
    if (level != 11) {
        body.classList.add("red");
        setTimeout(function () {
            body.classList.remove("red");
            h3.innerText = "Press space to start the game";
            h4.innerText = `Score = ${level-1}/10`;
        }, 1000);
    } else {
        body.classList.add("green");
        setTimeout(function () {
            body.classList.remove("green");
            h3.innerText = "Congrats! You won the game. Press space to play again.";
            h4.innerText = `Score = ${level-1}/10`;
        }, 1000);
    }
    userSeq = [];
    gameSeq = [];
}