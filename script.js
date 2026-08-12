const quiz=[

{
question:"What does HTML stand for?",
answers:[
{ text:"Hyper Text Markup Language", correct:true},
{ text:"Home Tool Markup Language", correct:false},
{ text:"Hyperlinks Text Mark", correct:false},
{ text:"Hyper Tool Language", correct:false}
]
},

{
question:"Which language is used for styling?",
answers:[
{ text:"Java", correct:false},
{ text:"CSS", correct:true},
{ text:"Python", correct:false},
{ text:"C++", correct:false}
]
},

{
question:"Which is JavaScript Framework?",
answers:[
{ text:"React", correct:true},
{ text:"MongoDB", correct:false},
{ text:"MySQL", correct:false},
{ text:"Bootstrap", correct:false}
]
}

];

let current=0;
let score=0;

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const next=document.getElementById("next");

function loadQuiz(){

answers.innerHTML="";

let q=quiz[current];

question.innerHTML=q.question;

q.answers.forEach(answer=>{

let btn=document.createElement("button");

btn.innerHTML=answer.text;

btn.onclick=()=>selectAnswer(answer.correct,btn);

answers.appendChild(btn);

});

}

function selectAnswer(correct,button){

Array.from(answers.children).forEach(btn=>btn.disabled=true);

if(correct){

button.classList.add("correct");

score++;

}else{

button.classList.add("wrong");

}

}

next.onclick=()=>{

current++;

if(current<quiz.length){

loadQuiz();

}else{

question.innerHTML=`Quiz Finished<br>Score : ${score}/${quiz.length}`;

answers.innerHTML="";

next.innerHTML="Restart";

next.onclick=()=>location.reload();

}

};

loadQuiz();