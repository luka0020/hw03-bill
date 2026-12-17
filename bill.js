// bill.js - ითვლის თითოეული მეგობრის წილს, ნაშთს, ლუწ/კენტობას და პირობებს

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

const isEvenFriends = friends % 2 === 0;
const canSplitOrCover = wallet >= share || leftover === 0;

console.log(`Bill: ${bill}, Friends: ${friends}, Share: ${share}, Leftover: ${leftover}`);
console.log(`Even friends: ${isEvenFriends}`);
console.log(`Can cover share or no leftover: ${canSplitOrCover}`);

// Number("ten") აბრუნებს NaN-ს (Not-a-Number), რადგან "ten" არ არის რიცხვითი სტრიქონი
console.log(Number("ten"));
