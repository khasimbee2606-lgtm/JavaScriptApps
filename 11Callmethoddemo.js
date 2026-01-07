//Call Method
const productInfo = {
  pdetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + rating + " " + price;
  },
};
const product = {
  pid: 10001,
  pname: "Iphone",
};
console.log(productInfo.pdetails.call(product, 4, 100000));
//call method is used to call the function and object values
