let number = 10500;
let month = 30;
let year = 365;
console.log("year", Math.floor(number / year));
number = number % year;
console.log("month", number / month);
console.log("days", number % month);
