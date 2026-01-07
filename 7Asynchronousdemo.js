console.log("First");
setTimeout(() => {
  console.log("SECOND");
}, 2000);
setTimeout(() => {
  console.log("THIRD");
}, 0);
console.log("FOUR");
