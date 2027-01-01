

let userInput = prompt("Enter a character");
let code = userInput.charCodeAt(0);

if (code >= 65 && code <=90) {
    alert("You've entered a uppercase letter");
}
else if (code >= 97 && code <= 122) {
    alert("You've entered a lowercase letter");
}
else if (code >= 48 && code <= 57) {
    alert("You've entered a number");
}

let integerOne = +prompt("Enter a integer");
let integerTwo = +prompt("Enter another integer");

if (integerOne > integerTwo) {
    alert(integerOne + " is the bigger integer");
}
else if (integerTwo > integerOne) {
    alert(integerTwo + " is the bigger integer");
}
else {
    alert("Both integers are equal");
}

let inputUser = +prompt("Enter a number");

if (inputUser > 0) {
    alert("The number you entered is positive");
}
else if (inputUser < 0) {
    alert("The number you entered is negative");
}
else {
    alert("The number you entered is 0");
}

let userCharacter = prompt("Enter a vowel");


if (userCharacter.toLowerCase() === "a" || userCharacter.toLowerCase() === "e"  || userCharacter.toLowerCase() === "i" ||  userCharacter.toLowerCase() === "o" ||  userCharacter.toLowerCase() === "u" ) {
    alert(true);
}
else {
    alert(false);
}

let correctPassword = "ilovecats94";
let userPassword = prompt("Enter your password");

if (userPassword === "") {
    alert("Please enter you're password!");
}
else if (userPassword === correctPassword) {
    alert("Correct");
}
else {
    alert("Incorrect Password");
}

let hour = 13;

if (hour < 18) {
    alert("Good day!");
}
else {
    alert("Good evening");
}

let time = +prompt("Enter the time like (e.g 1900 for 7pm)");


if (time >= 2100) {
    alert("Good night!");
}
else if (time >= 1700) {
    alert("Good evening");
}
else if (time >= 1200) {
    alert("Good afternoon");
}
else {
    alert("Good morning");
}
