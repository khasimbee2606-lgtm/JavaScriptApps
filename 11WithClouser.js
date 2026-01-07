//with clouser
const cresult = (() => {
  let counter = 0;
  return function () {
    counter += 1;
    return counter;
  };
})(); //self invoking functions
console.log(cresult());
console.log(cresult());
console.log(cresult());
