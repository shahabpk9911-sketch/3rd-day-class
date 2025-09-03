// task of day 3.
// Write a program to find the largest of three numbers using nested if-else statements.
function findLargest(a, b, c) {
    if (a >= b) {
        if (a >= c) {
            console.log(`${a} is the largest.`);
        } else {
            console.log(`${c} is the largest.`);
        }
    } else {
        if (b >= c) {
            console.log(`${b} is the largest.`);
        } else {
            console.log(`${c} is the largest.`);
        }
    }
}
findLargest(4,6,3); 