//debounce
//request data gathering logic
let button = document.getElementById("demo");
let clickresult = document.getElementById("sample");
let triggerresult = document.getElementById("simple");
//bussiness logic
let clickCount = 0;
let triggerCount = 0;
function debounce(fn, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn();
    }, delay);
  };
}
const debounceResult = debounce(() => {
  triggerCount++;
  triggerresult.innerHTML = `triggered ${triggerCount}`;
}, 1000);
button.addEventListener("click", () => {
  clickCount++;
  clickresult.innerHTML = `user entered charecters ${clickCount}`;
  debounceResult();
});
