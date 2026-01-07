//validation logic
function validate() {
  //request data gathering logic
  //capturing name and password
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/;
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

  return true;
}
