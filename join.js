//basic chaining order would be filter,map,reduce
//join == chaining
const students = [
  { name: "A", marks: 40, attend: 20 },
  { name: "B", marks: 70, attend: 30 },
  { name: "c", marks: 90, attend: 20 },
  { name: "D", marks: 90, attend: 23 },
];
const total = students
  .filter((s) => s.marks >= 50)
  .map((s) => s.marks)
  .reduce((sum, m) => sum + m, 0);
console.log(total);

//attendance reducing
const tot = students.map((s) => s.attend).reduce((sum, a) => sum + a, 0);
console.log(tot);

//counting attendance
const ans = students.reduce((total1, stu) => {
  total1[stu.attend] = (total1[stu.attend] || 0) + 1;
  return total1;
}, {});

console.log(ans);
