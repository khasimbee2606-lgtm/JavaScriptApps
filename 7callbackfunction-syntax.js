//call back function syntax types
//call back function as Anonomous(without name)
let prices = [20000, 30000, 50000, 40000];
const newPrices = prices.map((val) => {
  return val - 5000;
}); //here no name of function so it is called anonomous function
console.log(newPrices);

//call back function with name
function sample() {
  console.log("HI");
}
function demo(callback) {
  return callback;
}
demo(sample()); //function in function
