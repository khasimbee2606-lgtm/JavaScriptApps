//datatypes in javascript (single line comments)
//datatypes are number,string,boolean,undefined,object(null,array)
//array should be defined in []--- array (object datatype)
//Advanced datatypes----bigint,symbol
//in javascript there are no particular datatypes to be defined it takes and gives values accordingly
var empid = 1001;
console.log(typeof empid); //number

var emobilenumber = 9555356564;
console.log(typeof emobilenumber); //number

var esalary = 45000.99;
console.log(typeof esalary); //number

var ename = "mahesh";
console.log(typeof ename); //string

var contractemp = true;
console.log(typeof contractemp); //boolean

var pf;
console.log(typeof pf); //undefined

var esi = null;
console.log(typeof esi); //null---object

var dese = ["deve", "hr", "manager"];
console.log(typeof dese); //array---object

var custinfo = {
  cid: 2001,
  cname: "man",
  caddress: "guntur",
};
console.log(typeof custinfo); //object----object

//ADVANCED DATATYPES(ES-6)
var tcs_turnover = BigInt(546574766213464644);
console.log(typeof tcs_turnover); //big int--newly introduced

var pname = Symbol("Samsung");
var pname1 = Symbol("Samsung");
console.log(typeof pname); //symbol
console.log(pname == pname1); //false--as symbols cant be compared
