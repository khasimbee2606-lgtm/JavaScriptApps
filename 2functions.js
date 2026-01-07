//functions in js(basic,arrow)
function ShowMsg() {
  console.log("Hi");
}
ShowMsg(); //without parameters

//function with parameters
function SumOfNumbers(a, b) {
  console.log(a + b);
}
SumOfNumbers(20, 10); //arguments(10,20),parameters(a,b)

//return a value from function
function MulOfNumbers(a, b) {
  return a * b; //used to retrive value in future
}
//console.log(MulOfNumbers(10, 30));
let mul = MulOfNumbers(10, 30);
console.log(mul);

//ES6 new functions
//--------ARROW FUNCTION--------
//fat arrow notation(=>)
const ArrowDemo = () => {
  console.log("Arrow function demo");
};
ArrowDemo();

//arrow function with parameters
const AddNum = (a, b) => {
  console.log(a + b);
};
AddNum(10, 20);

//in simple way-- for some stmts only
const Add = (x, y) => x + y;
console.log(Add(10, 20));

//arrow function with return
const MulNum = (a, b) => {
  return a * b;
};
console.log(MulNum(10, 5));
//without return
const SubNum = (a, b) => a - b;
console.log(SubNum(10, 5));

//REST PARAMETER
// used to print multiple parameter values using ...c
//rest parameter should be placed in the last of the list
console.log("printing numbers using rest parameter");
const Printnum = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(...c); //30,40,50
};
Printnum(10, 20, 30, 40, 50);

//DEFAULT PARAMETERS-
//it should be defined in last place only
console.log("default parameter");
const AddNumbers = (a, b = 20) => {
  console.log(a + b);
};
AddNumbers(10, 40); //50
