//If-Else Statements.
//task of day 3.
// Write a program to check if a number is positive, negative, or zero
function checkNumber(num) {
    if (num > 0) {
        console.log(`${num} is positive.`);
    } else if (num < 0) {
        console.log(`${num} is negative.`);
    } else {
        console.log(`${num} is zero.`);
    }
}
checkNumber(10);