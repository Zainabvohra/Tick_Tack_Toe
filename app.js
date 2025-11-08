let boxes=document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turno=true;

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetgame = () => {
    let turno=true;
    boxenabled();
    msgcontainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",(e)=>{
        console.log("box was clicked");
        if(turno){
            box.innerText = "O";
            box.style.color="black"
            turno = false;
        }else{
             box.innerText = "X";
             box.style.color="red"
            turno = true;
        }
        box.disabled=true;
        checkwinner();
    })
});

const boxenabled = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}


const boxdisabled = () => {
    for (let box of boxes){
        box.disabled = true;
    }
}
const showwinner = (winner) => {
    msg.innerHTML = `CONGRATULATIONS, WINNER IS ${winner}`;
    msgcontainer.classList.remove("hide");
    boxdisabled();
}


const checkwinner = () => {
    for(let pattern of winpatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                showwinner(pos1);
                return; // Important: Exit if there's a winner
            }
        }
    }

    // Draw condition
    let isDraw = true;
    for (let box of boxes) {
        if (box.innerText === "") {
            isDraw = false;
            break;
        }
    }

    // If all boxes are filled and no winner
    if (isDraw) {
        msg.innerHTML = `It's a draw!`;
        msgcontainer.classList.remove("hide");
        boxdisabled();
    }
};


newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);

