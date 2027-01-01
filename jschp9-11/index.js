

const userInput = prompt("Enter your city");


if (userInput === "Karachi") {
    alert("Welcome to the city of lights");
}

const userGender = prompt("Whats your gender");

if (userGender === "Male") {
    alert("Good morning sir!");
}
else if (userGender === "Female") {
    alert("Good morning Ma'am");
}

const userColor = prompt("What is the colour of traffic");

if (userColor === "red") {
    alert("Must stop");
}
else if (userColor === "yellow") {
    alert("Ready to move");
}
else if (userColor === "green") {
    alert("Move now");
}


const userFuel = +prompt("What is the remaining fuel");

if (userFuel < 0.25) {
    alert("Please refill the fuel in your car");

}


let a = 4;

if (++a === 5) {
   alert("given condition for variable a is true");
}

let b = 82;

if (b++ === 83) {
    alert("given condition for variable b is true");
}

let c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
}

let materialCost = 20000;
let laborCost = 2000;
let totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

if (true) {
    alert("True");
}

if (false) {
    alert("False");
}

if ("car" > "cat") {
    alert("car is smaller than cat");
}
let totalMarks = 300
let userBioMarks = +prompt("How much marks did u obtain in biology?");
let userchemMarks = +prompt("How much marks did u obtain in chemistry?");
let userphyMarks = +prompt("How much marks did u obtain in physics?");
let marksObtained = userBioMarks + userchemMarks + userphyMarks;
let percentage = (marksObtained / totalMarks) * 100;

document.write("<h1>" + "Marks Sheet" + "</h1>");
document.write("<br><br>" + "Total marks: " + totalMarks );
document.write("<br>" + "Marks Obtained: " + marksObtained);
document.write("<br>" + "Percentage: " + percentage + "%");

if (percentage >= 80) {
    document.write("<br>" + "Grade: " + "A-one");
    document.write("<br>" + "Remarks : " + "Excellent");
}
else if (percentage >= 70) {
    document.write("<br>" + "Grade: " + "A");
    document.write("<br>" + "Remarks : " + "Good");
}
else if (percentage >= 60) {
    document.write("<br>" + "Grade: " + "B");
    document.write("<br>" + "Remarks : " + "You need to improve");
}
else  {
    document.write("<br>" + "Grade: " + "Fail");
    document.write("<br>" + "Remarks : " + "Sorry");
}


let secretNumber = 43;
let userGuess = +prompt("Guess the number");

if (userGuess === secretNumber) {
    alert("Bingo! Correct Answer.");
}
else if (++userGuess === secretNumber) {
    alert("Close enough to the correct answer");
}

let givenNumber = +prompt("Enter a number");
if (givenNumber % 3 === 0) {
    alert("The number u entered is divisible by 3");
}

let givenInput = +prompt("Enter a number");
let answer = givenInput % 2;

if (answer === 0) {
    alert("The number u entered is even");
}
else if (answer === 1) {
    alert("The number u entered is odd")
}

let temperature = +prompt("What is the current temperature?");

if (temperature > 40 ) {
    alert("It is too hot outside!");
}
else if (temperature > 30 ) {
    alert("The weather today is normal.");
}
else if (temperature > 20) {
    alert("Today's weather is cool.");
}
else  {
    alert("OMG! Today's weather is so cool.");
}

let firstNumber = +prompt("What's the first number?");
let secondNumber = +prompt("What's the second number?");
let operation = prompt("Enter operation (+,-,*,/,%)")

if (operation === "+") {
    alert(firstNumber + secondNumber);
}
else if (operation === "-") {
    alert(firstNumber - secondNumber);
}
else if (operation === "/") {
    alert(firstNumber / secondNumber);
}
else if (operation === "*") {
    alert(firstNumber * secondNumber);
}
else if (operation === "%") {
    alert(firstNumber % secondNumber);
}
