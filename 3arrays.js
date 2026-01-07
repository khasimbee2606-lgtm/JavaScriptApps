//ARRAYS IN JS
//Ways to create an array
let pnames = ["Realme", "LG", "vivo", "Samsung"]; //Literal syntax
let prices = new Array(20000, 30000, 40000, 50000); //object syntax

//to get array values
console.log(pnames[3]); //to get exact value from the array
console.log("---using for of--- ");
for (let names of pnames) {
  console.log(names); //to get all values
}

//using for each method
console.log("---using for each---");
let names = pnames.forEach((val) => {
  console.log(val); //function logic within function---CALL BACK FUNCTION--
});

//TO ADD ELEMENTS
//PUSH METHOD,UNSHIFT METHOD,SPLICE METHOD
//push method is used to add element in last of array
console.log("---push---");
pnames.push("oppo");
console.log(pnames);

//unshift is used to add element in first of array
console.log("---unsift--");
pnames.unshift("poco");
console.log(pnames);

//splice method is used to add element in specifed index
console.log("---splice method---");
pnames.splice(3, 0, "moto", "nokia");
console.log(pnames);

//TO REMOVE ELEMENT
//POP,SHIFT,SPLICE,DELETE
console.log("----pop-----");
pnames.pop();
for (let names of pnames) {
  console.log(names);
}

//shift
console.log("---shift----");
pnames.shift();
for (let names of pnames) {
  console.log(names);
}

//splice
console.log("----splice----");
pnames.splice(2, 1);
for (let names of pnames) {
  console.log(names);
}

//delete operation
//console.log("---delete---");
//delete pnames[3];
//for (let names of pnames) {
//console.log(names);
//}

//PORTION OF AN ARRAY
//SLICE method
console.log("----slice method----");
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));

//to SEARCH
//index of,last index of,includes,find(advanced)
let pnames1 = ["Realme", "LG", "vivo", "Samsung"];
console.log(pnames1.indexOf("Realme")); //0

//SORT
console.log("---sort---");
console.log(pnames1.sort());
console.log(pnames.reverse());

//ARRAY ADVANCED METHODS(ES6+)
//---REDUCE METHOD----
let sum = prices.reduce((total, val) => {
  return total + val;
});
console.log(sum);

//map
let offerprice = prices.map((val) => {
  return val - 5000;
});
console.log(offerprice);

//TO CONCATINATE
//CONCAT,SPREAD OPERATOR
let pnames2 = ["lenovo", "hp"];
console.log(pnames1.concat(pnames2));

//spread operator
//It is used to merge arrays
let brands = [...pnames1, ...pnames2];
console.log(brands);
