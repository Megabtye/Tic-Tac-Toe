let btn = document.querySelectorAll(".box")
let turn = "1st";
let winningstatements = document.querySelector("p");
let resetbtn = document.querySelector(".reset"); 
let draw = document.querySelector(".notDraw");
for (let i of btn) {
    i.addEventListener( "click" , () => {
        
        if (turn === "1st"){
            winningstatements.innerText = "X won the game";
            
        }else if(turn==="2nd"){
            winningstatements.innerText = "O won the game";

        }
        
        
        if (turn == "1st" && i.innerText === "" ){
         i.innerText = "X";
         turn = "2nd";
        }else if( turn == "2nd" && i.innerText === ""){
            i.innerText ="O";
            i.classList.add("box0");
            i.classList.remove("box")
            turn = "1st";
        };
        for(let idx= 0 ; idx <= 6 ; idx += 3){
            if ( btn[idx].innerText === btn[idx +1].innerText && btn[idx +1].innerText  === btn[idx +2].innerText && btn[idx].innerText !== "" ){
                winningstatements.classList.add("win");
                winningstatements.classList.remove("notwin");
                turn="null";
                resetbtn.classList.add("resetwin");
                resetbtn.classList.remove("reset");
                resetbtn.addEventListener("click", () =>{
                 turn="1st";
                 for(let clr of btn){
                  clr.innerText="";
                  clr.className = "box";
                  resetbtn.classList.add("reset");
                  resetbtn.classList.remove("resetwin");
                  winningstatements.classList.add("notwin");
                  winningstatements.classList.remove("win");
                  
                }
            })
            }
        }
        for(let idx= 0 ; idx <= 2 ; idx ++){
            if ( btn[idx].innerText === btn[idx +3].innerText &&
                 btn[idx +3].innerText  === btn[idx +6].innerText &&
                 btn[idx].innerText !== "" ){
                 winningstatements.classList.add("win");
                 winningstatements.classList.remove("notwin");
                 turn="null";
                 resetbtn.classList.add("resetwin");
                 resetbtn.classList.remove("reset");
                resetbtn.addEventListener("click", () =>{
                 turn="1st";
                 for(let clr of btn){
                  clr.innerText="";
                  clr.className = "box";
                  resetbtn.classList.add("reset");
                  resetbtn.classList.remove("resetwin");
                  winningstatements.classList.add("notwin");
                  winningstatements.classList.remove("win")
                }
            })
            }
        }
        if ( btn[0].innerText === btn[4].innerText &&
                 btn[4].innerText  === btn[8].innerText &&
                 btn[0].innerText !== "" ){
                 winningstatements.classList.add("win");
                 winningstatements.classList.remove("notwin");
                 turn="null";
                 resetbtn.classList.add("resetwin");
                 resetbtn.classList.remove("reset");
                resetbtn.addEventListener("click", () =>{
                 turn="1st";
                 for(let clr of btn){
                  clr.innerText="";
                  clr.className = "box";
                  resetbtn.classList.add("reset");
                  resetbtn.classList.remove("resetwin");
                  winningstatements.classList.add("notwin");
                  winningstatements.classList.remove("win")
                }
            })
        }

        if ( btn[2].innerText === btn[4].innerText &&
                 btn[4].innerText  === btn[6].innerText &&
                 btn[2].innerText !== "" ){
                winningstatements.classList.add("win");
                winningstatements.classList.remove("notwin");
                turn="null";
                resetbtn.classList.add("resetwin");
                resetbtn.classList.remove("reset");
                resetbtn.addEventListener("click", () =>{
                 turn="1st";
                 for(let clr of btn){
                  clr.innerText="";
                  clr.className = "box";
                  resetbtn.classList.add("reset");
                  resetbtn.classList.remove("resetwin");
                  winningstatements.classList.add("notwin");
                  winningstatements.classList.remove("win")
                }
            })
        }

        if (btn[0].innerText !== "" && 
            btn[1].innerText !== "" && 
            btn[2].innerText !== "" && 
            btn[3].innerText !== "" && 
            btn[4].innerText !== "" && 
            btn[5].innerText !== "" && 
            btn[6].innerText !== "" &&
            btn[7].innerText !== "" &&
            btn[8].innerText !== "" &&
            winningstatements.className != "win"
        ){
          draw.classList.add("draw");
          draw.classList.remove("notDraw")
          resetbtn.classList.add("resetwin");
          resetbtn.classList.remove("reset");
          resetbtn.addEventListener("click", () =>{
          turn="1st";
          draw.classList.remove("draw");
          draw.classList.add("notDraw");
          for(let clr of btn){
          clr.innerText="";
          clr.className = "box";
          resetbtn.classList.add("reset");
          resetbtn.classList.remove("resetwin");
        
          }

            })
          
        }

       
    })
}


