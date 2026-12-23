

var studentName = prompt("What is your name?", "Javeria");
var studentClass = prompt("What class are you in?", "Matric-Biology(Section-A)");
var studentRollNumber = Number(prompt("What is your roll number", 19));
var studentSubjects = Number(prompt("How many subjects do you have?", "3"));
var totalMarksOfSubjects = 100;
var totalMarks = totalMarksOfSubjects + totalMarksOfSubjects + totalMarksOfSubjects;
var bioMarks = Number(prompt("Enter biology marks", 75));
var chemMarks  = Number(prompt("Enter chemistry marks", 90));
var phyMarks = Number(prompt("Enter physics marks", 60));
var totalMarksGained = bioMarks + chemMarks + phyMarks;
var percentage = (totalMarksGained / totalMarks) * 100;


document.write("<h1>Report Card</h1>");
document.write("<table>");
document.write("<tr>");
document.write("<th>Student Name</th>");
document.write("<th>Class</th>");
document.write("<th>Roll No</th>");
document.write("<th>Total subjects</th>");
document.write("<th>Marks Gained</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Total Marks Gained</th>");
document.write("<th>Percentage</th>");
document.write("<th>Examination Status</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + studentName + "</td>");
document.write("<td>" + studentClass + "</td>");
document.write("<td>" + studentRollNumber + "</td>");
document.write("<td>" + studentSubjects + "</td>");
document.write("<td>b:" + bioMarks +  "<br>c: " + chemMarks + "<br>p: " + phyMarks + "</td>");
document.write("<td>b: " + totalMarksOfSubjects + "<br>c: " + totalMarksOfSubjects + "<br>p: " + totalMarksOfSubjects + "<br>" + "<b>" + totalMarks + "</b>" + "</td>");
document.write("<td>" + totalMarksGained + "</td>");
document.write("<td>" + percentage  + "%" + "</td>");

if (totalMarksGained >= 180){
    document.write("<td>Pass</td>");
}
if (totalMarksGained < 180){
    document.write("<td>Fail</td>");
}
document.write("</tr>");
document.write("</table>");
