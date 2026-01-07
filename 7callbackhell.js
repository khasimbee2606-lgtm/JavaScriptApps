//here if we use more inner functions-call back functions then
//there is a missing in logic -callback hell problem
const student_details = () => {
  console.log("STUDENT INFO");
  setTimeout(() => {
    let roll_no = [1, 2, 3, 4];
    console.log(roll_no);
    setTimeout(
      () => {
        const data = {
          sname: "baji",
          qual: "btech",
        };
        console.log(`name is ${data.sname}
            qualification is ${data.qual}
            roll no ${roll_no}`);
      },
      2000,
      roll_no[1]
    );
  }, 2000);
};
student_details();
