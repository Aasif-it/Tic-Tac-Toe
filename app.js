let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newBtn = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnindicator = document.querySelector("#turn-indicator")
let playerO = true;
const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
const resetGame = () =>{
    playerO = true;
    enabledboxes();
    msgContainer.classList.add("hide");

}
const disabledboxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enabledboxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (playerO) {
            box.innerText = "O";
            playerO = false;
            box.classList.add("o-style");
            turnindicator.innerText="player X's Turn";
        } else {
            box.innerText = "X";
            playerO = true;
            box.classList.add("x-style");
            turnindicator.innerText="player O's Turn";
        }
        box.disabled = true;
        checkWinner();
    }
    )

}
);
const showWinner = (winner) => {
    msg.innerText= `congratulation,The Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledboxes();
}
const checkWinner = () => {
    for (let pattern of winningCombos) {
        let pos0val = boxes[pattern[0]].innerText;
        let pos1val = boxes[pattern[1]].innerText;
        let pos2val = boxes[pattern[2]].innerText;
        if(pos0val!="" && pos1val!="" && pos2val!=""){
        if(pos0val===pos1val && pos1val===pos2val ){
            console.log("win");
            showWinner(pos0val);

    }
}
}
}
newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);