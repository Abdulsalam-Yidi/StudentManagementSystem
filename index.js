const { displayStudent } = require("./student");

const { calculateResult } = require("./results");

displayStudent();

const score = 75;

console.log("Examination Score:", score);
console.log("Result:", calculateResult(score));
const { loginStudent } = require("./login");

console.log(loginStudent("student1", "12345"));