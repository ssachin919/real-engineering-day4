const courses = require("./courses");

function greetUser(name) {
    return `Namaste! ${name}. Welcome to Git basics!`;
}

console.log(greetUser("Sachin"));

console.log("Courses in this series:");

courses.forEach((course, index) => {
  console.log(`${index + 1}. ${course}`);
});