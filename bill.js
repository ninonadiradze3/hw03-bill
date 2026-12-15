//bill.js - split the bill between friends 
const billText = "87"
const friends = 4;
const wallet = 25;   

const bill = Number (billText) 
const leftover = bill % friends; 
const share = (bill - leftover) / friends;

const isEven = friends % 2 === 0;

const canPay = wallet >= share && bill > 0 ;

console.log("Bill:", bill);
console.log("Share:", share);
console.log("Leftover:", leftover);
console.log("Even number of friends:", isEven);
console.log("Can pay:", canPay);

console.log(Number("ten"))
// Returns NaN because "ten" cannot be converted to a number.

