
var num1 = 3;
var num2 = 5;
var addedNum = num1 + num2;

document.write("Sum of " +  num1 + " and " + num2 + " is " + addedNum);

var num3 = 5;
var num4 = 3;
var subtractedNum = num3 - num4;
document.write("<br>Subtraction of " + num3 + " And " + num4 + " is " + subtractedNum);

var num5 = 3;
var num6 = 5;
var multipliedNum = num5 * num6;
document.write("<br>Multiplication of " + num5 + " and " + num6 + " is " + multipliedNum);

var num7 = 3;
var num8 = 5;
var dividedNum = num7 / num8;
document.write("<br>Division of " + num7 + " and " + num8 + " is " + dividedNum);

var num9 = 3;
var num10 = 5;
var modulusNum = num9 % num10;
document.write("<br>The Modulus of " + num9 + " and " + num10 + " is " + modulusNum);


var beforeIncrement;
document.write("<br>Value after variable declaration is " + beforeIncrement);
beforeIncrement = 5;
document.write("<br>Initial value " + " = " + beforeIncrement);

var afterIncrement = ++beforeIncrement;
document.write("<br>Value after increment is " + afterIncrement);

var afterIncrement = afterIncrement + 7;
document.write("<br>Value after addtion is: " + afterIncrement);

var afterDecrement = --afterIncrement;
document.write("<br>Value after decrement is: " + afterDecrement);

var remainder = afterDecrement / 3;
document.write("<br>The remainder is: " + remainder);


var oneTicketCost = 600;
var fiveTicketCost = 600 * 5;
document.write("<br>Total cost to buy 5 tickets to a movie is " + fiveTicketCost + "PKR");

document.write("<h1>Table of four</h1>");
var four1 = 4*1;
document.write("4x1 = " + four1);
var four2 = 4*2;
document.write("<br>4x2 = " + four2);
var four3 = 4*3;
document.write("<br>4x3 = " + four3);
var four4 = 4*4;
document.write("<br>4x4 = " + four4);
var four5 = 4*5;
document.write("<br>4x5 = " + four5);
var four6 = 4*6;
document.write("<br>4x6 = " + four6);
var four7 = 4*7;
document.write("<br>4x7 = " + four7);
var four8 = 4*8;
document.write("<br>4x8 = " + four8);
var four9 = 4*9;
document.write("<br>4x9 = " + four9);
var four10 = 4*10;
document.write("<br>4x10 = " + four10);

var celsius = 25;
var celsiusToFarenheit = (celsius * 9) / 5 + 32;
document.write("<br><br><br>" + celsius + "°C" + " is " + celsiusToFarenheit + "°F" +  "</h1>");

var farenheit = 70;
var farenheitToCelsius = (farenheit - 32) * 5 / 9;
document.write("<br>" + farenheit + "°F" + " is " + farenheitToCelsius + "°C" + "</h1>");

document.write("<h1>Shopping Cart</h1>");

var itemOne = 650;
var quantityOne = 3;
var itemTwo = 100;
var quantityTwo = 7;
var shoppingCharges = 100;
var totalCost = (itemOne * quantityOne) + (itemTwo * quantityTwo) + shoppingCharges;
document.write("Price of item 1 is " + itemOne);
document.write("<br>Quantity of item 1 is " + quantityOne);
document.write("<br>Price of item 2 is " + itemTwo);
document.write("<br>Quantity of item 2 is " + quantityTwo);
document.write("<br><br>Total cost of your order is " + totalCost);


document.write("<h1>Marks Sheet</h1>");
var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks) * 100;
document.write("Total Marks : " + totalMarks);
document.write("<br>Marks obtained :" + marksObtained);
document.write("<br>Percentage : " + percentage + "%");

document.write("<h1>Currency In PKR</h1>");
var usDollar = 10;
var pkrRupee = 104.80;
var usToPkr = usDollar * pkrRupee;
var saudiRiyal = 25;
var pkrRupee2 = 28;
var riyalToPkr = saudiRiyal * pkrRupee2;
document.write("Total currency in PKR: " + (usToPkr + riyalToPkr));

var initial = 5;
var operation = ((initial + 5) * 10) / 2;

document.write("<h1>Age Calculator:</h1>");
var currentYear = 2026;
var birthYear = 2010;
var supposedAge = currentYear - birthYear;
document.write("Current Year = " + currentYear);
document.write("<br>birth Year = " + birthYear);
document.write("<br>Your Age is: " + supposedAge);

document.write("<h1>The Geometrizer</h1>");
var radius = 20;
var circumference = 2 * 3.14 * radius;
console.log(circumference);
var area = 3.14 * radius * radius;
document.write("Radius of a circle: " + radius);
document.write("<br>Circumference of a circle " + circumference);
document.write("<br>The Area of circle is: " + area);

document.write("<h1>The LifeTime supply of calculator</h1>");

var favouriteSnack = "chocolate chip";
var currentAge = 16;
var estimatedAge = 65;
var amount = 3;
var final = (estimatedAge - currentAge) * amount;
document.write("Favourite Snack: " + favouriteSnack);
document.write("<br>Current Age: " + currentAge);
document.write("<br>Estimated Maximum Age: " + estimatedAge);
document.write("<br>Amount of snacks per day: " + amount);
document.write("<br>You will need " + final + " " + favouriteSnack + " to last you untill the ripe age of " + estimatedAge);