//ES6 new features
//Multi line strings-we need to use one special operator
// backtick(`)
console.log("---backtick---");
let info = `Vignan's Lara Institute of Technology & Science (VLITS) is a
private engineering college in Vadlamudi, Andhra Pradesh, established in 2007`;
console.log(info);

//string Interpolation--used to bind dynamic values using $ symbol
console.log("---string interpolation---");
let firstname = "khasim";
let lastname = "Bee";
console.log(`${firstname} ${lastname}`);

//Array destructing--dividing/splitting array
console.log("---Array destructing---");
let pnames = ["realme", "lg", "vivo"];
let [brand1, brand2, brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);

//Object destructing---dividing object
console.log("---object destructing---");
const movieInfo = {
  mname: "Bahubali",
  director: "Rajmouli",
  producer: "shobu",
};
let { mname, director, producer } = movieInfo;
console.log(mname);
console.log(director);
console.log(producer);
