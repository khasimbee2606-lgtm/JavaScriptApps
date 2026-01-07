//Without Clouser
//if local is with in the function then it will be always first priority
let counter = 1; //global variable
const cresult = () => {
  let counter = 0; //local variable
  counter += 1;
  return counter;
};
console.log(cresult());
console.log(cresult());
console.log(cresult());
