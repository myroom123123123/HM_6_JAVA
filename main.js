//Умови (if / else / switch)
//task 1
let age = prompt("Введіть ваш вік:");
age = Number(age);
if (age < 18) {
    console.log("Доступ заборонено");
} else if (age >= 18 && age <= 60) {
    console.log("Доступ дозволено");
} else {
    console.log("Рекомендується відпочинок");
}

//task 2
let num1 = Number(prompt("Введіть перше число:"));
let num2 = Number(prompt("Введіть друге число:"));
let operator = prompt("Введіть оператор (+, -, *, /):");
let result;

switch (operator) {
    case "+":
        result = num1 + num2;
        console.log(`Результат: ${result}`);
        break;
    case "-":
        result = num1 - num2;
        console.log(`Результат: ${result}`);
        break;
    case "*":
        result = num1 * num2;
        console.log(`Результат: ${result}`);
        break;
    case "/":
        if (num2 !== 0) {
            result = num1 / num2;
            console.log(`Результат: ${result}`);
        } else {
            console.log("Помилка: Ділення на нуль неможливе.");
        }
        break;
    default:
        console.log("Невідомий оператор");
}

// Цикли (for / while / do...while)
//task 1
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

//task 2
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(`Сума чисел від 1 до 100: ${sum}`);

//task 3
let input;
do {
    input = prompt("Введіть слово 'stop' для зупинки циклу:");
} while (input.toLowerCase() !== "stop");
console.log("Цикл зупинено.");

//Функції
//task 1
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log(isPrime(11)); // true
console.log(isPrime(4));  // false

//task 2
function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log(reverseString("hello"));

//task 3
function getFactorial(n) {
    if (n < 0) return null;
    if (n === 0 || n === 1) return 1;
    let factorial = 1;
    for (let i = 2; i <= n; i++) {
        factorial *= i;
    }
    return factorial;
}
console.log(getFactorial(5));

//Додаткове
const secretNumber = Math.floor(Math.random() * 100) + 1;
let guess;
do {
    guess = Number(prompt("Вгадайте число від 1 до 100:"));
    if (guess < secretNumber) {
        console.log("Більше");
    } else if (guess > secretNumber) {
        console.log("Менше");
    }
} while (guess !== secretNumber);
console.log("Вітаємо! Ви вгадали число.");