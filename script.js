let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let msg = document.querySelector(".msg");
let hide = document.querySelector(".hide");
let span =  document.querySelector("#sp1");
let turnO = true; 

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){  
            box.innerText = "O";
            box.style.color = "red";
            turnO = false;
        }
        else{
            box.innerText = "X";
            box.style.color = "blue";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    })
})
const resetGame = ()=>{
    turnO = true;
    enableBoxes();
    msg.classList.add("hide");
}
const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "";   
    }
}
const disabledBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const showWinner = (Winner) =>{
    span.innerText = `Player ${Winner}`;
    msg.classList.remove("hide");
    reset.innerText = "New Game";
    disabledBoxes();
}
function highlightWinner(pattern){
    pattern.forEach((index) => {
        boxes[index].style.backgroundColor = "lightgreen";
    });
    disabledBoxes();
}
const tieGame = ()=>{
    msg.innerText = "Game Tie";
    msg.classList.remove("hide");
    resetGame();

}


const checkWinner = ()=>{
    for(let pattern of winPattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if(pos1Val !== "" && pos2Val !== "" && pos3Val !== ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                highlightWinner(pattern);      
                showWinner(pos1Val);
                break;
            }
        }       
    }
}
reset.addEventListener("click",()=>{
    reset.innerText = "Reset Game";
    resetGame();
});
