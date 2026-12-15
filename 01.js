// console.log("Salom JavaScript")
// const name = "Dilshod";
// let age = 28;
// age = 28;

// console.log("Salom")
// console.log(`Ismim ${name}, yoshim ${age}`)

// if (age >= 18 && name !== "") {
//     console.log("Katta")
// } else if (age > 12) {
//     console.log("O'rta")
// } else {
//     console.log("Bola")
// }

// array
// const nums = [1,2,3];
// nums.push(4);
// nums.length;
// nums.map(n => n * 2);
// nums.filter(n => n > 2);

// // objcet
// const user = {name: "Ali", age: 20};
// user.name;
// user.city = "Toshkent";
// console.log(user);
// console.log(user.name);

// // function
// function add(a, b) {
//     return a + b;
// }

// const multiply = (a, b) => a * b;

// Homework
const students = [
    {name: "Ali", score: 80},
    {name: "Vali", score: 75},
    {name: "Hasan", score: 40},
    {name: "Husan", score: 76},
];

const getGrade = (score) => {
  if (score >= 86) return "A";
  if (score >= 71) return "B";
  if (score >= 56) return "C";
  return "F";
};

for (const student of students) {
    const grade = getGrade(student.score);
    console.log(`${student.name}, ${student.score} - ${grade}`);
}
const filteredStudents = students.filter(student => student.score >= 56).map(student => `${student.name}`);
console.log(filteredStudents);