//Bind method
const minfo = {
  movieDetails: function () {
    return this.hname + " " + this.vname;
  },
};
const pushpa = {
  hname: "Allu Arjun",
  vname: "fahad fassil",
};
let mres = minfo.movieDetails.bind(pushpa);
console.log(mres());
