const p1 = {
   button :  document.querySelector(".p1btn"),
   score : document.querySelector(".p1Score"),
    display : p1Display=0
   }
const p2 = {
   button :  document.querySelector(".p2btn"),
   score :document.querySelector(".p2Score"),
    display : p2Display=0
}
const winningNoScore = document.querySelector("#winningNo")
const resetBtn = document.querySelector(".end")
let winningScore = parseInt(winningNoScore.value);;
let isGameOver = false;
function resetGame(){
     isGameOver=false;
     for(p of [p1,p2]){
       p.display = 0
         p.score.textContent = 0;
          pScore.classList.remove('has-text-success' , 'has-text-danger');
  p.button.disabled = false;
     }

//   p1Display=0;
//  p2Display= 0;
//     p1.score.textContent = 0;
//     p2.score.textContent = 0;
//      p1Score.classList.remove('has-text-success' , 'has-text-danger');
//      p2Score.classList.remove('has-text-success','has-text-danger');
//         p1.button.disabled = false;
//            p2.button.disabled = false;
         
};
function updateButton(player , opponent){
 if(!isGameOver){
    player.display +=1;
    if( player.display === winningScore){
        isGameOver = true;
         player.score.classList.add('has-text-success');
           opponent.score.classList.add('has-text-danger');
             player.button.disabled = true;
           opponent.button.disabled = true;
    }
    player.score.textContent = player.display;
   }
}
p1.button.addEventListener('click', function (){
  updateButton(p1,p2);
});
p2.button.addEventListener('click', function (){
 updateButton(p2,p1);
});
winningNoScore.addEventListener('change', function (){
   winningScore = parseInt(this.value);
   resetGame();
});
resetBtn.addEventListener('click', resetGame);
