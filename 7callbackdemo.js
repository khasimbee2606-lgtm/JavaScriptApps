//call back with synchronuous
//synchronuos execution-one sequence(print)
console.log("HI");
let prices = [20000, 30000, 40000, 50000];
const nerPrices = prices.filter((val) => {
  return val > 20000;
});
console.log(nerPrices);
console.log("Hello");
