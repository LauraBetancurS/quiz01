const words= {maracuya, sonic , alemania, computador,airpods,
};

const Wordtoguess = document.getElementById('palabra-adivinada'); 
const Userguess = document.getElementById('imput-letra'); 
const btncheck = document.getElementById('btn-check');
 const message  = document.getElementById('message');
 const NewBtn  = document.getElementById('btn-New');
 const Manytries  = document.getElementById('tries');
  const ManyMistakes = document.getElementById('mistakes');


let currentWord = '';     
let correct = 0;  
let tries=0;         
let incorrect = 0;
let Triesmax = 6; 
let Fails = []; 
let wordAdivinate = [];


function LeterCheck() {
  if (wordAdivinate.join("") === currentWord) {
    message.textContent = "Ganaste";




  } 
  
  else if (tries >=Triesmax ){
    message.textContent= `perdiste wey so sorry`;
  }
  
  
  
}

function game  (    ){

let  currentWord =words       ( Math.random* words.lenght ) 





//aqui va una funccion aqui con el viejo math random  que me ayude a lo de aleatorio cuya funcion no me puedo sacar de la cabeza :C pero hoy vision


}