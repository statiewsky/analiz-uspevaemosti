
const { calculateAverage, findTopStudent, filterFailed, addLetterGrade } = require("./main.js");

const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Даниил", score: 45 }
];

console.log("Средний балл группы:", calculateAverage(grades));

console.log("Лучший студент:", findTopStudent(grades));

console.log("Список должников:", filterFailed(grades, 60));

console.log("Итоговый массив:", addLetterGrade(grades));
