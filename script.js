let boxes = document.querySelectorAll(".btn");
let reset = document.querySelector(".rest-btn");
let newgame = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-conatiner");
let msg = document.querySelector("#msg");

let turnO = true;

let winnPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    // console.log("HH");
    // box.innerText ="X"
    if (turnO) {
      box.innerText = "O"; //player o
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});
const showWinner = (winner) => {
  msg.innerText = `congratulation winner is ${winner} `;
  msgContainer.classList.remove("hide");
  disable();
};

const disable = () => {
  for (box of boxes) {
    box.disabled = true;
  }
};


 const enable =()=>{
    for( box of boxes){
        box.disabled =false;
        box.innerText=" ";

    }

 }

const checkWinner = () => {
  for (let pattern of winnPattern) {
    // console.log(pattern);
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        // console.log("winner", pos1);
        showWinner(pos1);
      }
    }
  }
};

const resetgame = () => {
  turnO = true;
  enable()
  msgContainer.classList.add("hide")

};


newgame.addEventListener("click",resetgame)
reset.addEventListener("click",resetgame)
