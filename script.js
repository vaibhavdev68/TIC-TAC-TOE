let gameBtn = document.querySelectorAll(".game-btn");
let resetGameBtn = document.querySelector("#reset");
let restartGameBtn = document.querySelector("#restart");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector(".msg");


let turnO= true;
let count = 0;


const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];
const restartGame = ()=>{
    turnO= true;
    count=0;
    enableBtn();
     msgContainer.classList.add("hide");
     restartGameBtn.classList.add("hide");
}


const resetGame = ()=>{
    turnO= true;
    count=0;
    enableBtn();
    msgContainer.classList.add("hide");
    restartGameBtn.classList.add("hide");

}

gameBtn.forEach((btn)=>{ 
    btn.addEventListener("click", ()=> {
        if(turnO){
            btn.textContent = "O"
            turnO = false;

        }else{
            btn.textContent = "X"
            turnO = true;
        }
        btn.disabled = true;
        count++;

       let isWinner = checkWinner();
       if(count === 9 && !isWinner){
        gamedraw();
       }
    });
});

const checkWinner = ()=>{
    for(let pattern of winPatterns){
       let pos1Val = gameBtn[pattern[0]].textContent;
       let pos2Val = gameBtn[pattern[1]].textContent;
       let pos3Val = gameBtn[pattern[2]].textContent;

       if(pos1Val!="" && pos2Val!="" && pos3Val !=""){
          if(pos1Val === pos2Val && pos2Val === pos3Val){
            showWinner(pos1Val);
            

          }

       }
    }
}

const disableBtn = ()=>{
    for(let btn of gameBtn){
        btn.disabled = true;
    }
}
const gamedraw = ()=>{
    msg.innerText = "Game was a draw";
    msgContainer.classList.remove("hide");
    disableBtn();
}

const showWinner =(winner)=>{
    msg.innerText = `Congratulation , winner is ${winner}`;
    msgContainer.classList.remove("hide")
    restartGameBtn.classList.remove("hide");
     disableBtn();

}
const enableBtn = ()=>{
    for(let btn of gameBtn){
        btn.disabled = false;
        btn.innerText =""
    }
}

restartGameBtn.addEventListener("click",restartGame);
resetGameBtn.addEventListener("click",resetGame);