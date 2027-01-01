

let studentNames = [];
let studentNamesAlso = new Array();

let cities = ["Karachi", "Quetta", "Lahore"];
let counting = [1, 2, 3, 4];
let booleanArray = [true, false];
let mixedArray = [1, "Cat", 2, "Dog"];

document.write("<b>" + "Qualifications: " + "</b>");
let education = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS" ,"M.Phil.", "PhD"];
document.write("<br><br>" + education[0]);
document.write("<br>" + education[1]);
document.write("<br>" + education[2]);
document.write("<br>" + education[3]);
document.write("<br>" + education[4]);
document.write("<br>" + education[5]);
document.write("<br>" + education[6]);
document.write("<br>" + education[7]);

let newStudentNames = ["Michael", "John", "Tony"];
let studentScores = [320, 230, 480];
let totalMarks = 500;
let percentageOne = (studentScores[0] / totalMarks) * 100;
let percentageTwo = (studentScores[1] / totalMarks) * 100;
let percentageThree = (studentScores[2] / totalMarks) * 100;

document.write("<br><br>Score of " + newStudentNames[0] + " is: " + studentScores[0]);
document.write("<br>Percentage: " + percentageOne + "%");
document.write("<br><br>Score of " + newStudentNames[1] + " is: " + studentScores[1]);
document.write("<br>Percentage: " + percentageTwo + "%");
document.write("<br><br>Score of " + newStudentNames[2] + " is: " + studentScores[2]);
document.write("<br>Percentage: " + percentageThree + "%");


let colorNames = [];

let userColor = prompt("What color do u want to add to the beginning of an array?");

colorNames.unshift(userColor);
document.write("<br><br>" + colorNames);

let userColorEnd = prompt("What color do u want to add to the end of an array?");

colorNames.push(userColorEnd);
document.write("<br>" + colorNames);

colorNames.unshift("yellow", "orange");
document.write("<br>" + colorNames);

colorNames.shift();
document.write("<br>" + colorNames);

colorNames.pop();
document.write("<br>" + colorNames);

let userAdd = prompt("What color do u want to add?");
let userAddIndex = +prompt("Which index do u want to add it at?");

colorNames.splice(userAddIndex, 0, userAdd);
document.write("<br>" + colorNames);

let userDelete = +prompt("How many colors do u want to delete?");
let userDeleteIndex = +prompt("Which index do u want to delete it at?");

colorNames.splice(userDeleteIndex, userDelete);
document.write("<br>" + colorNames);

let studentArrayScores = [320, 230, 480, 120];
document.write("<br><br>Scores of students: " + studentArrayScores);
studentArrayScores.sort();
document.write("<br>Ordered Scores of students: " + studentArrayScores);


document.write("<h1>Cities list:</h1>");
let citiesList = ["Karachi", "Quetta", "Lahore", "Islamabad"];
document.write(citiesList);
document.write("<h1>Selected cities list:</h1> ");
let selectedCitiesList = citiesList.slice(1,3);
document.write(selectedCitiesList);

let arr = ["This", "is", "my","cat"];
let newArr = arr.join(" ");
document.write("<br><br>Array: " + arr);
document.write("<br>String: " + newArr);


let customArr = [];
customArr.push("Mango");
customArr.push("Apple");
customArr.push("Banana");
document.write("<br><br>Fruits: " + customArr);
document.write("<br>Out: " + customArr.shift());
document.write("<br>Out: " + customArr.shift());
document.write("<br>Out: " + customArr.shift());


let alsoCustomArr = [];
alsoCustomArr.push("keyboard");
alsoCustomArr.push("mouse");
alsoCustomArr.push("printer");
document.write("<br><br>Devices: " + alsoCustomArr);
document.write("<br>Out: " + alsoCustomArr.pop());
document.write("<br>Out: " + alsoCustomArr.pop());
document.write("<br>Out: " + alsoCustomArr.pop());

let phones = ["Apple", "Samsung", "Nokia", "Motorola", "Sony", "Haier"];

document.write("<br><br><select>");
document.write("<option>" + phones[0] + "</option>");
document.write("<option>" + phones[1] + "</option>");
document.write("<option>" + phones[2] + "</option>");
document.write("<option>" + phones[3] + "</option>");
document.write("<option>" + phones[4] + "</option>");
document.write("<option>" + phones[5] + "</option>");
document.write("</select>");
