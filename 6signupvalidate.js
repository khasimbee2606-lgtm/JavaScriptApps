//validation logic
function validate() {
  //let labelname=document.getElementById("id")
  //request data gathering logic
  //capturing name and password
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let cnfpassword = document.getElementById("cnfpass").value;
  let mobile_no = document.getElementById("mobileno").value;
  let regex = /[a-z][A-Z]/;
  let mbregx = /[0-9]{10}/;
  let e_mail = document.getElementById("email").value;
  //validation logic
  if (username == "") {
    alert("please enter user name");
    return false;
  }
  if (password == "") {
    alert("please password");
    return false;
  }
  //password validation
  if (password.length < 8 || password.length > 12) {
    alert("password should be minimum 8 charecters and maximum 12 charecters");
    return false;
  }
  if (!regex.test(password)) {
    alert(
      "password should be combination of small,capital letters and numbers"
    );
    return false;
  }
  if (cnfpassword != password) {
    alert("password doesnot matches");
    return false;
  }
  //mobile no
  if (mobile_no == "") {
    alert("please enter mobile no");
    return false;
  }
  if (mobile_no.length < 10) {
    alert("mobile number should be of 10 digits");
    return false;
  }
  if (!mbregx.test(mobile_no)) {
    alert("Mobile number should be only numbers");
    return false;
  }
  if (e_mail == "") {
    alert("enter email");
    return false;
  }
  if (!e_mail.icludes(".com")) {
    alert("ente valid");
    return false;
  }
  return true;
}
