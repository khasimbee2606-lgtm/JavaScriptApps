const nums = [1, 2, 3, 4];
// Baics imple function
function double(n) {
  return n * 2;
}
const result = nums.map(double); //nums.map(function name)
console.log(result);

//arrow function
const double1 = (n) => {
  return n * 3;
};
const result1 = nums.map(double1);
console.log(result1);

//Inline or Anonymous
const result2 = nums.map((n) => n * 4);
console.log(result2);

// () => ({}); this is return objects - in anonymous
const result3 = nums.map((n) => ({
  val: n,
  sq: n * n,
}));
console.log(result3);

//even function
const numbers = [1, 2, 3, 4, 5];
function isEven(n) {
  return n % 2 === 0;
}
const resulteven = numbers.filter(isEven);
console.log(resulteven);

//inline function
const ans = numbers.filter((n) => {
  return n % 2 === 0;
});
console.log(ans);

//multiple objects function

//filter=>data will be returned based on conditions
const users = [
  { name: "A", age: 17 },
  { name: "B", age: 21 },
  { name: "c", age: 19 },
];
const userresult = users.filter((u) => u.age >= 18);
console.log(userresult);

const students = [
  { name: "A", marks: 20 },
  { name: "B", marks: 55 },
  { name: "c", marks: 99 },
  { name: "D", marks: 33 },
];
const passresult = students.filter((s) => s.marks >= 40);
console.log("pass students", passresult);
const fail = students.filter((s) => s.marks <= 40);
console.log("fail students", fail);

//reduce =>reduce overall data into single data according to conditions
//when we use reduce we need to pass two variables
const data = [1, 2, 3, 4, 5];
function sum(acc, n) {
  return acc + n;
}
const res = data.reduce(sum, 0);
console.log(res);

//inline function
const inlineres = data.reduce((total, num) => total + num, 0);
console.log(inlineres);
