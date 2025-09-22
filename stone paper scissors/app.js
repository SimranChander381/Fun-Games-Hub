let userScore =0;
let ComputerScore =0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#computer-score");
const generateCompChoice = () =>
{
    const options = ["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];


   //rock , paper , scissors
   

};
const drawGame = ()=>
{
   // console.log("GAME WAS DRAW");
    msg.innerText="GAME DRAW! PLAY IT AGAIN";
    msg.style.backgroundColor = " #081b31";
}
const showWinner=(userWin,userchoice,compChoice) =>
{
    if(userWin)
    {
        userScore++;
        userScorepara.innerText=userScore;
//console.log("you win");
        msg.innerText=`YOU WIN! YOUR ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

    }
    else{
        ComputerScore++;
        compScorepara.innerText=ComputerScore;
        //console.log("you loose");
        msg.innerText=`YOU LOOSE!  ${compChoice} beats YOUR ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playgame = (userchoice) =>
{
    console.log("user choice =" , userchoice);
    //GENERATE COMPUTER CHOICE:
    const compChoice=generateCompChoice();
    console.log("comp choice : " , compChoice);
    if(userchoice===compChoice)
    {
        drawGame();
    }
    else{
        let userWin = true;
        if(userchoice==="rock")
        {
           userWin=compChoice==="paper"? false: true;
        }
        else if(userchoice==="paper")
        {
            userWin=compChoice==="scissors" ? false : true;
        }
        else
        {
            userWin=compChoice==="rock" ? false:true;
        }
        showWinner(userWin,userchoice,compChoice);

    }

};
choices.forEach((choice)=>
{
    choice.addEventListener("click",()=>
    {
        const userchoice = choice.getAttribute("id");
        console.log(userchoice);
        playgame(userchoice)

    });
});