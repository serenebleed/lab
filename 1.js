// 1
const studentName = "Азим";
const birthYear = 2008;
const university = "Пучон";

let age = 18;
let course = 2;
let gpa = 4;

console.log(studentName, birthYear, university);
console.log(age, course, gpa);

// 2
let subject = "JS";
let studentsCount = 25;
let isTopStudent = true;
let nothingYet;
let emptyVal = null;

console.log(subject, typeof subject);
console.log(studentsCount, typeof studentsCount);
console.log(isTopStudent, typeof isTopStudent);
console.log(nothingYet, typeof nothingYet);
console.log(emptyVal, typeof emptyVal);

// 3
let score = 75;
const maxScore = 100;
score = 90;
console.log(score, maxScore);

// 4
let gradeScore = 84;
if (gradeScore < 0 || gradeScore > 100) {
    console.log("Некорректная оценка");
} else if (gradeScore >= 90) {
    console.log("Отлично");
} else if (gradeScore >= 70) {
    console.log("Хорошо");
} else if (gradeScore >= 60) {
    console.log("Удовлетворительно");
} else {
    console.log("Неудовлетворительно");
}

// 5
let num = 7;
if (num > 0) {
    console.log("Положительное");
} else if (num < 0) {
    console.log("Отрицательное");
} else {
    console.log("Ноль");
}

if (num % 2 === 0) {
    console.log("Чётное");
} else {
    console.log("Нечётное");
}

// 6
for (let i = 1; i <= 20; i++) {
    console.log(i);
}
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 7
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);

// 8
let tableNum = 5;
for (let i = 1; i <= 10; i++) {
    console.log(tableNum + " x " + i + " = " + (tableNum * i));
}

// 9
let student = {
    name: "Азим",
    age: 18,
    course: 2,
    university: "Пучон",
    grades: [80, 75, 90, 85, 70]
};
console.log(student);
console.log(student.name);
console.log(student.age);
console.log(student.grades);

// 10
let product = {
    name: "Мышь",
    price: 350000,
    qty: 2,
    category: "Девайсы"
};
let sumPrice = product.price * product.qty;
console.log(product.name, product.price, product.qty, sumPrice);
if (sumPrice > 1000000) {
    console.log("Дорогой заказ");
} else {
    console.log("Обычный заказ");
}

// 11
function calculateSum(a, b) {
    return a + b;
}
console.log(calculateSum(2, 3));
console.log(calculateSum(10, 15));
console.log(calculateSum(7, 8));

// 12
const calculateSquare = function (x) {
    return x * x;
};
console.log(calculateSquare(3));
console.log(calculateSquare(6));
console.log(calculateSquare(10));

// 13
let st = {
    name: "Азим",
    age: 18,
    course: 2,
    grades: [80, 85, 78, 90, 82]
};

let sumGrades = 0;
for (let i = 0; i < st.grades.length; i++) {
    sumGrades += st.grades[i];
}

function calculateAverage(sum, count) {
    return sum / count;
}

const checkResult = function (avg) {
    if (avg < 0 || avg > 100) return "Некорректная оценка";
    if (avg >= 90) return "Отлично";
    if (avg >= 70) return "Хорошо";
    if (avg >= 60) return "Удовлетворительно";
    return "Неудовлетворительно";
};

let avg = calculateAverage(sumGrades, st.grades.length);
let res = checkResult(avg);
let passed = avg >= 60 ? "Экзамены сданы успешно" : "Экзамены не сданы";

console.log("=== ОТЧЁТ О СТУДЕНТЕ ===");
console.log("Имя: " + st.name);
console.log("Возраст: " + st.age);
console.log("Курс: " + st.course);
console.log("Оценки: " + st.grades);
console.log("Сумма оценок: " + sumGrades);
console.log("Средний балл: " + avg);
console.log("Результат: " + res);
console.log("Статус: " + passed);