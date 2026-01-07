function one() {
  two();
  console.log("ONE");
}
function two() {
  three();
  console.log("TWO");
}
function three() {
  console.log("THREE");
}
one();
