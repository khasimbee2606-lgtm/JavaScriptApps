//dom methods
//dom(document object model)
//para
document.getElementById("info").innerHTML = "clg in AP";

//styles
document.getElementById("sample").style.color = "red";

//adding attributes(class)
document.getElementById("info").setAttribute("class", "democlass");
//attribute(h2)
const result = document.createElement("h2");
result.innerText = "welcome to cse";
document.body.appendChild(result);
