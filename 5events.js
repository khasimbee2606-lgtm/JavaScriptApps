//Events in js
//event logic
function sample() {
  alert("hiiiii");
}
let btnvalue = document.getElementById("btn");
btnvalue.addEventListener("click", sample);

function sample1() {
  alert("hiiiii");
}
let btnvalue1 = document.getElementById("btn2");
btnvalue1.addEventListener("click", sample1);

//MOUSE HOVER
let headerval = document.getElementById("header");
const mousehover = () => {
  headerval.style.color = "green";
};
let mouseout = () => {
  headerval.style.color = "red";
};
headerval.addEventListener("mouseover", mousehover);
headerval.addEventListener("mouseout", mouseout);

//
let inpval = document.getElementById("ip");
let paraval = document.getElementById("para");
const inputlogic = () => {
  let userval = inpval.value;
  paraval.textContent = userval;
};
inpval.addEventListener("inputvalue", userval);
