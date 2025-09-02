let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnx= true;
const winningPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
// let  =[[]]
boxes.forEach((box =>{
    box.addEventListener("click",()=>{
        // console.log("Box was clicked")
         if(turnx){
            box.innerText="X"
            turnx=false;
        }else{
            box.innerText="Y"
            turnx=true;
        }
        box.disabled=true;
        chekWinner();
    })
}))
const disabeBoxes=()=>{
for(let box  of boxes){
box.disabled=true;

}
}
const enableBoxes=()=>{
for(let box  of boxes){
box.disabled=false;
box.innerText=""
}
}

const showWinner = (winner) =>{
    msg.innerText=`Congratulations you are Winner ${winner}`;
    msgContainer.classList.remove("hide")
    disabeBoxes()
};
const chekWinner = ()=>{
    for(pattern of winningPattern){      
          let pos1value=boxes[pattern[0]].innerText
          let pos2value=boxes[pattern[1]].innerText
           let pos3value=boxes[pattern[2]].innerText
           
         if(pos1value !="" && pos2value !="" && pos3value !="" ){
            if(pos1value ===pos2value && pos2value === pos3value){
                // console.log("You are winner",pos1value)
                showWinner(pos1value);
            }
        }
       
    }
}
const resetgame= ()=>{
    turnx=true;
    enableBoxes()
    msgContainer.classList.add("hide")
}

newgamebtn.addEventListener("click",resetgame)
resetbtn.addEventListener("click",resetgame)