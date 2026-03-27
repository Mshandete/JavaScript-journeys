let countA = 0;
let countB = 0;

function VoteA(){
  countA++;
  UpdateResult();
}

function VoteB(){
  countB++;
  UpdateResult();
}

function UpdateResult(){
  document.getElementById("vote").innerHTML = "A: "+ countA + " || B:" + countB ;
}


