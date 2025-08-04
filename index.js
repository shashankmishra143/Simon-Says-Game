let gameseq =[];
let userseq = [];

let level =0;
let started = false;

let h2 = document.querySelector('h2');
let btns = ["red", "yellow", "green", "purple"];

document.addEventListener("keypress", function(){
    if (started == false) {
        console.log ("Game started");
        started = true;
    }
    levelup();
})

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");        
    }, 250);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");        
    }, 250);
}
function levelup() {
    userseq = [];
    level++;
    h2.innerText = `level ${level}`;
    let randIdx = Math.floor(Math.random() * 3);
    let randcolor = btns[randIdx];
    let randbtn = document.querySelector(`.${randcolor}`);
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randbtn);
}
function checkans(){
    let idx = level-1;
    if( userseq[idx] ==gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelup, 1000);
        }
    }else {
        h2.innerHTML = `Game Over! Your Score was <b> ${level} <b> <br> Press any key to restart`;
        document.querySelector('body').style.backgroundColor ="red";
        setTimeout(function() {
            document.querySelector('body').style.backgroundColor = "white";
        }, 150);
        reset();
    }

  
}

function btnpress() {
    console.log(this);
    let btn = this;
    userflash(btn);

    usercolor = btn.getAttribute("id");
    userseq.push(usercolor);

    checkans(userseq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
    btn.addEventListener('click',btnpress);
}

function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}
