

document.write("<h1>Result</h1>");
var a = 10;
document.write("The value of a is: " + a);
document.write("<br><br>The Value of ++a is: " + ++a);
document.write("<br>Now the value of a is: " + a);
document.write("<br>The Value of a++ is: " + a++);
document.write("<br>Now the value of a is: " + a);
document.write("<br>The value of --a is: " + --a);
document.write("<br>Now the value of a is: " + a);
document.write("<br>The value of a-- is: " + a--);
document.write("<br>Now the value of a is: " + a);

var a = 2;
document.write("<br><br><br>a is: " + a);
var b = 1;
document.write("<br>b is: " + b);
var result = --a - --b + ++b + b--;
document.write("<br>result is: " + result);

// --a; is pre-decrement which turns the value of a into 1.

// --a - --b; here the value of a is 1 and the value of b is 0 due to 
// pre-decrement and them being subtracted makes it equal to 1.

// --a - --b + ++b; here the value of b is 1 due to pre-increment and 
// it gets added into the previous calculated value 1 and becomes 2.


// --a - --b + ++b + b--; here the value of b is 0 due to 
// post-decrement and it uses b's current value(1) and gets added 
// to the previously calculated value and the result is 3 and then 
// afterward b's value becomes 0.


var userInput = prompt("Hello, how are you doing today?" , "Im doing great!");


var userNumber = prompt("Enter a number 1-50" , "5");
document.write("<br><br><br>" + userNumber * 1);
document.write("<br>" + userNumber * 2);
document.write("<br>" + userNumber * 3);
document.write("<br>" + userNumber * 4);
document.write("<br>" + userNumber * 5);
document.write("<br>" + userNumber * 6);
document.write("<br>" + userNumber * 7);
document.write("<br>" + userNumber * 8);
document.write("<br>" + userNumber * 9);
document.write("<br>" + userNumber * 10);


var bio = prompt("What is your subject?", "Biology");
var chem = prompt("What is your subject?", "Chemistry");
var phy = prompt("What is your subject?", "Physics");
var totalMarks = 100;
var bioObtained = Number(prompt("How much marks did u get in bio?", "75"));
var chemObtained = Number(prompt("How much marks did u get in chem?", "90"));
var phyObtained = Number(prompt("How much marks did u get in phy?", "60"));

var bioPercentage = (bioObtained / totalMarks) * 100;
var chemPercentage = (chemObtained / totalMarks) * 100;
var phyPercentage = (phyObtained / totalMarks) * 100;
var finalTotalMarks = totalMarks + totalMarks + totalMarks;
var finalObtained = bioObtained + chemObtained + phyObtained;
var finalPercentage = (finalObtained / finalTotalMarks) * 100;

document.write("<br><br>" + "<table>");
document.write("<tr>")
document.write("<th>Subjects</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Percentage</th>");

document.write("</tr>");
document.write("<tr>");
document.write("<td>" + bio + "</td>");
document.write("<td>" + totalMarks + "</td>");
document.write("<td>" + bioObtained + "</td>");
document.write("<td>" + bioPercentage + "%" + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + chem + "</td>");
document.write("<td>" + totalMarks + "</td>");
document.write("<td>" + chemObtained + "</td>");
document.write("<td>" + chemPercentage + "%" + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + phy + "</td>");
document.write("<td>" + totalMarks + "</td>");
document.write("<td>" + phyObtained + "</td>");
document.write("<td>" + phyPercentage + "%" + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th></th>");
document.write("<td><b>" + finalTotalMarks + "</b>" + "</td>");
document.write("<td><b>" + finalObtained + "</b>" + "</td>");
document.write("<td><b>" + finalPercentage + "</b>" + "%" + "</td> +");
document.write("</tr>");
document.write( "</table>");
