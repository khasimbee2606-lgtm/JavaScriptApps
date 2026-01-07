//operators in js
//Arithmetic operators(+,-,*,/,%)
let a = 10;
let b = 20;
console.log(a + b); //30
console.log(a - b); //-10
console.log(a * b); //200
console.log(a / b); //0.5
console.log(a % b); //10

//tricky
console.log(a + b + "hi"); //30hi
console.log("hi" + a + b); //hi1020-first string--every thing is treated as string
console.log("20" - "10"); //if two numbres(strings) output=20-10=10
console.log("20" * "10"); //200
console.log("20" / "2"); //10
console.log("20" / 2); //10
console.log("30" / "hi"); //NaN-NOT A NUMERIC

//Comparison operators
//== focus on only values
//==== focus on both value and syntax(datatypes)
let c = 20; //literal syntax
console.log(b == c); //true
console.log(b === c); //true
``;
let d = new Number(20); //object syntax
console.log(d); //[Number:20]
console.log(b == d); //true  ==value
console.log(b === d); //false ===both value and data
