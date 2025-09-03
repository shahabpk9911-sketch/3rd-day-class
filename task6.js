//task of day 3.
// Write a program that uses the ternary operator to check if a number is even or odd.
function checkEvenOdd(num) {
    let result = (num % 2 === 0) ? 'Even' : 'Odd';
    console.log(`${num} is ${result}.`);
}
checkEvenOdd(9);