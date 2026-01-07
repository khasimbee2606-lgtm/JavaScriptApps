//this keyword-used to use current object
const empInfo = {
  efirstName: "khasim Bee",
  elastName: "shaik",
  fullName: function () {
    return this.efirstName + " " + this.elastName;
  }, //function inside object
};
console.log(empInfo.fullName());
