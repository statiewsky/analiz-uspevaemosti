
// Массив оценок студентов
const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Даниил", score: 45 }
];

// Средний балл группы
function calculateAverage(data) {
  let sum = 0;

  for (const student of data) {
    sum += student.score;
  }

  return sum / data.length;
}

// Поиск лучшего студента
function findTopStudent(data) {
  let top = data[0];

  for (const student of data) {
    if (student.score > top.score) {
      top = student;
    }
  }

  return top.name;
}

// Поиск должников
function filterFailed(data, passScore) {
  const failed = [];

  for (const student of data) {
    if (student.score < passScore) {
      failed.push(student.name);
    }
  }

  return failed;
}

// Добавление буквенных оценок
function addLetterGrade(data) {
  const result = [];

  for (const student of data) {
    let letter;

    if (student.score >= 90) {
      letter = "A";
    } else if (student.score >= 75) {
      letter = "B";
    } else {
      letter = "C";
    }

    result.push({ ...student, letter: letter });//создаем копию студента и добавляем туда новое поле
  }

  return result;
}

// Передаем функции в другой файл
module.exports = {
  calculateAverage,
  findTopStudent,
  filterFailed,
  addLetterGrade
};
