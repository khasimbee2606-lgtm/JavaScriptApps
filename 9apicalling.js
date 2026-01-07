//JSON-java script object notation-
// --it is human readable format
// -most commonly used
//XML-xtention markup lang-
// we use tags here-
// it is complex when compared to js

//API CALLING WITH ASYNC AWAIT
const postinfo = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
postinfo();
