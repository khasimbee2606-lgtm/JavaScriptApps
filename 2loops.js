//loops in javascript
//for loop
console.log("-----for loop-----");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

//while loop
console.log("-----while loop-----");
let j = 1;
while (j <= 10) {
  console.log(j);
  j++;
}

///do-while loop
console.log("-----do-while loop-----");
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 10);

//new loops in ES6
//1."for in"   2."for of"
//these loops are used to retrive data from iterables(Strings ,Arrays ,Objects)

//For of -best for array values retrival(strings)-data
console.log("----for of----");
let pnames = ["Realme", "Samsung", "Vivo", "oppo"]; //in js we use [] to define array
for (let names of pnames) {
  console.log(names);
}

//for in
console.log("----for in----"); //index
for (let names in pnames) {
  console.log(pnames[names]);
}

let empinfo = {
  eid: 100,
  ename: "baji",
  esal: 100000,
};
for (let info in empinfo) {
  console.log(empinfo[info]); //for in
}

//how to retrive from string
let colname = "Vignanslara";
for (let col of colname) {
  console.log(col);
}
for (let col in colname) {
  console.log(colname[col]);
}
