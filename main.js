//#1
function minNumber(a, b) {
  return a < b ? a : b;
}
console.log("#1 Менше число:", minNumber(5, 9));


//#2
function powNumber(num, exp) {
  return num ** exp;
}
console.log("#2 Результат піднесення у ступінь:", powNumber(2, 3));


//#3
function calc(a, b, sign) {
  switch (sign) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : "Ділення на нуль!";
    default: return "Невірний знак операції!";
  }
}
console.log("#3 Калькулятор:", calc(8, 2, '+')); 
console.log("#3 Калькулятор:", calc(8, 2, '/')); 


//#4
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log("#4 Число просте?:", isPrime(7)); 
console.log("#4 Число просте?:", isPrime(10));


//#5

function multiplicationTable(n) {
  console.log(`\n#5 Таблиця множення для ${n}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} × ${i} = ${n * i}`);
  }
}
for (let i = 2; i <= 9; i++) {
  multiplicationTable(i);
}


//#6

function mM(a, b) {
  return a - Math.floor(a / b) * b;
}
console.log("#6 Залишок від ділення 10 % 3 =", mM(10, 3));
console.log("#6 Залишок від ділення 25 % 7 =", mM(25, 7));


//#7
function sumNumbers(...nums) {
  return nums.reduce((sum, n) => sum + n, 0);
}
console.log("#7 Сума чисел:", sumNumbers(2, 4, 6)); 


//#8
function maxNumbers(...nums) {
  return Math.max(...nums);
}
console.log("#8 Найбільше число:", maxNumbers(3, 10, 7, 1));


//#9
function showNumbersInRange(start, end, even) {
  console.log(`\n#9 ${even ? "Парні" : "Непарні"} числа від ${start} до ${end}:`);
  for (let i = start; i <= end; i++) {
    if (even && i % 2 === 0) console.log(i);
    else if (!even && i % 2 !== 0) console.log(i);
  }
}
showNumbersInRange(1, 10, true);
showNumbersInRange(1, 10, false);


//#10
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function nextDay(day, month, year) {
  const daysInMonth = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  day++;
  if (day > daysInMonth[month - 1]) {
    day = 1;
    month++;
    if (month > 12) {
      month = 1;
      year++;
    }
  }

  return `${day}.${month}.${year}`;
}
console.log("#10 Наступний день після 28.2.2024:", nextDay(28, 2, 2024));
console.log("#10 Наступний день після 31.12.2023:", nextDay(31, 12, 2023));
