let gameSeq=[];
let userSeq=[];
let btns=["pink","green","orangered","blue"];
let started=false;

document.addEventListener("keypress", function(){
    if(started==false){
        console.log("Game started");
        started=true;

        levelUp();
    }
})

function gameFlash(btn) {
 btn.classList.add("flash");
 setTimeout(function(){
    btn.classList.remove("flash");
 }, 150);
}
function userFlash(btn) {
 btn.classList.add("userflash");
 setTimeout(function(){
    btn.classList.remove("userflash");
 }, 150);
}


let level=0;
let h3=document.querySelector("h3");
function levelUp(){
    level++;
    h3.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random() * 4);
    let randCol=btns[randIdx];
    console.log(randCol);
    gameSeq.push(randCol);
    let randBtn=document.querySelector(`.${randCol}`);
    gameFlash(randBtn);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function btnPress(){
    
    console.log(this);
    let btn=this;
   // userFlash(btn);
    let userCol=btn.getAttribute("id");
    console.log(userCol);
    userSeq.push(userCol);
    let userBtn=document.querySelector(`.${userCol}`);
    userFlash(userBtn);
    nxtLevel();
}
let score=0;
let max=0;
function nxtLevel(){

if(JSON.stringify(gameSeq)==JSON.stringify(userSeq)){
   score++;
    userSeq.length=0;
    setTimeout(levelUp, 1000);
}
else{
    
    if(gameSeq.length==userSeq.length){
    h3.innerText=`Wrong choice! Game over. Your score = ${score}. Press any key to start the game`;
    
    let h4=document.querySelector("button");
    if(score>max){
        max=score;
         h4.innerText=`Highest Score= ${score}`;
    }else{
    h4.innerText=`Highest Score= ${max}`;
    }
    let body=document.querySelector("body");
    body.classList.add("wrong");
    setTimeout(function(){
        body.classList.remove("wrong");
    }, 500);
    
    reset();
    }
}
 }


function reset(){
    started=false;
    level=0;
    score=0;
    gameSeq.length=0;
    userSeq.length=0;
   
    
}
