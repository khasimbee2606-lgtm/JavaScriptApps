//Variables  in javascript
//To define varibales we use var,let,const
//es6 keywords

var p_name = "realme";
//drawbacks of var
//1st drawback
var p_name = "samsung";
console.log(p_name); //samsung
//2nd drawback-outer for loop---values continues and changes
for (var i = 1; i <= 10; i++) {
  console.log("inner i value:" + i);
}
console.log("outer i value" + i);
//to overcome drawbacks of we use let and const
//const---for fixed like pi,days,panvalue
const pancard = 64646464;
console.log(pancard);
//let
let value = 66;
console.log(value);
