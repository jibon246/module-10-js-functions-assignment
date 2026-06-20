// 1. calculateDifference
function calculateDifference(a, b) {
  return a - b;
}

console.log("Difference:", calculateDifference(10, 5));


// 2. isOdd
function isOdd(num) {
  return num % 2 !== 0;
}

console.log("Is Odd:", isOdd(7));


// 3. findMin
function findMin(numbers) {
  return Math.min(...numbers);
}

console.log("Minimum:", findMin([10, 3, 8, 1]));


// 4. filterEvenNumbers
function filterEvenNumbers(numbers) {
  return numbers.filter(num => num % 2 === 0);
}

console.log("Even Numbers:", filterEvenNumbers([1,2,3,4,5,6]));


// 5. sortArrayDescending
function sortArrayDescending(numbers) {
  return [...numbers].sort((a, b) => b - a);
}

console.log("Descending Order:", sortArrayDescending([5,1,9,2]));


// 6. lowercaseFirstLetter
function lowercaseFirstLetter(str) {
  return str.charAt(0).toLowerCase() + str.slice(1);
}

console.log(lowercaseFirstLetter("JavaScript"));


// 7. findAverage
function findAverage(numbers) {
  let sum = numbers.reduce((acc, num) => acc + num, 0);
  return sum / numbers.length;
}

console.log("Average:", findAverage([10,20,30,40]));


// 8. isLeapYear
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log("Leap Year 2024:", isLeapYear(2024));
console.log("Leap Year 2025:", isLeapYear(2025));