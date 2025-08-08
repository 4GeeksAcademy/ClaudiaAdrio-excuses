let who = ['My dog', 'A seagull', 'The mailman', 'My bird'];
let action = ['ate', 'stole', 'crushed', 'broke'];
let what = ['my homework', 'my lunch', 'the car'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was swimming'];

import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

function getRandom(anyArray){
  let max = anyArray.length -1;
  let min = 0;
  let random = getRandomNumber(min, max);
  return anyArray[random];
}

window.onload = function() {
  console.log("The dog ate my homework before the class");
  document.querySelector("#excuse").innerHTML = getRandom(who) + " " + getRandom(action) + " " + getRandom(what) + " " + getRandom(when)
};
