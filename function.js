// Basic simple function
function App() {
  const name = "Baji";
  const age = 20;
  console.log(`My name is ${name} and my age is ${age}`);
}
App();

// arrow function
const App1 = () => {
  const name = "baji";
  const age = 26;
  console.log(`My name is ${name} and my age is ${age}`);
};
App1();

//Inline or Anonymous
() => {
  console.log("Hello");
};
/* generally we execute anonymous function inside some other actions
like button clicked
button.addEventListener("click", () => {
  console.log("clicked");
});*/
