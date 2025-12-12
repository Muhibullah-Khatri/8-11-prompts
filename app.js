document.write('<h1> <center> INPUT	&	CONDITIONAL	STATEMENTS </h1> </center>')


var userName = prompt('Enter your name')
alert(`Hi, ${userName}`)

var num = Number(prompt("Enter a number for table:"));

if (num == "" || num == null) {
  num = 5;
}

document.write("<h1> Table of " + num + "<br></h1>");

document.write(`${num} x 1 = ${num * 1} <br> `);
document.write(`${num} x 2 = ${num * 2} <br> `);
document.write(`${num} x 3 = ${num * 3} <br> `);
document.write(`${num} x 4 = ${num * 4} <br> `);
document.write(`${num} x 5 = ${num * 5} <br> `);
document.write(`${num} x 6 = ${num * 6} <br> `);
document.write(`${num} x 7 = ${num * 7} <br> `);
document.write(`${num} x 8 = ${num * 8} <br> `);
document.write(`${num} x 9 = ${num * 9} <br> `);
document.write(`${num} x 10 = ${num * 10} <br> `);


var city = prompt('plz enter your city name');

if (city === "karachi") {
  alert(`Welcome to city of lights`)
} else {
  alert("Karachi, Karachi h")
}


var gender = prompt('Plz Enter Your Gender.');
// var fGender = prompt('Plz Enter Your Gender.');

if (gender === "male") {
  alert("Good Morning sir.")
} else if (gender === "female") {
  alert("Good Morning Ma’am.")
}

document.write('<h1><center>TRAFFIC SIGNAL</center></h1>')

var color = prompt("Enter traffic signal color:");

if (color === "red") {
  document.write("Vehicles must stop");
} else if (color === "yellow") {
  document.write("Vehicles should get ready to move");
} else if (color === "green") {
  document.write("Vehicles can move now");
}

var maxAge = prompt("Enter max age:");
var currentAge = prompt("Enter current age:");

if (currentAge <= maxAge) {
  alert("You are welcome");
} else {
  alert("Sorry, you are not allowed");
}

var fuel = prompt("Enter remaining fuel in litres:");

if (fuel < 0.25) {
  alert("Please refill the fuel in your car");
}

document.write(`<h1><center>MARK SHEET</h1></center>`)

var sub1 = Number(prompt("Marks of subject 1:"));
var sub2 = Number(prompt("Marks of subject 2:"));
var sub3 = Number(prompt("Marks of subject 3:"));
var total = 300;

var obtained = sub1 + sub2 + sub3;
var perc = (obtained / total) * 100;
var grade;
var remarks;

if (perc >= 80) {
  grade = "A-one"; remarks = "Excellent";
} else if (perc >= 70) {
  grade = "A"; remarks = "Good";
} else if (perc >= 60) {
  grade = "B"; remarks = "You need to improve";
} else {
  grade = "Fail"; remarks = "Sorry";
}

document.write("Total Marks: " + total + "<br>");
document.write("Marks Obtained: " + obtained + "<br>");
document.write("Percentage: " + perc + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);

document.write(`<h1><center>SHOPPING CART</h1></center>`)

var item1 = prompt("Enter name of item 1:");
var item2 = prompt("Enter name of item 2:");
var price1 = Number(prompt("Enter price of item 1:"));
var price2 = Number(prompt("Enter price of item 2:"));
var qty1 = Number(prompt("Enter quantity of item 1:"));
var qty2 = Number(prompt("Enter quantity of item 2:"));
var shipping = 300;

var costItem1 = price1 * qty1;
var costItem2 = price2 * qty2;
var subtotal = costItem1 + costItem2;
var total = subtotal + shipping;


document.write("Item 1: " + item1 + "<br>");
document.write("Price of " + item1 + ": " + price1 + " PKR<br>");
document.write("Quantity of " + item1 + ": " + qty1 + "<br>");
document.write("Total for " + item1 + ": " + costItem1 + " PKR<br><br>");

document.write("Item 2: " + item2 + "<br>");
document.write("Price of " + item2 + ": " + price2 + " PKR<br>");
document.write("Quantity of " + item2 + ": " + qty2 + "<br>");
document.write("Total for " + item2 + ": " + costItem2 + " PKR<br><br>");

document.write("Subtotal: " + subtotal + " PKR<br>");
document.write("Shipping Charges: " + shipping + " PKR<br>");

if (total > 2000) {
  var discount = total * 0.10;
  var finalTotal = total - discount;

  document.write("Discount (10%): " + discount + " PKR<br>");
  document.write("<b>Final Total: " + finalTotal + " PKR</b><br>");
} else {
  document.write("<b>Total Amount: " + total + " PKR</b><br>");
}


var secret = 7;
var guess = Number(prompt("Guess the number (1-10):"));

if (guess === secret) {
  alert("Bingo! Correct answer");
} else if (guess + 1 === secret) {
  alert("Close enough to the correct answer");
} else if (guess - 1 === secret) {
  alert("Close enough to the correct answer");
} else {
  alert(`Sorry, Try again`)
}

var num = Number(prompt("Enter a number:"));

if (num % 3 === 0) {
  alert("Number is divisible by 3");
}


var teamName1 = prompt(`Enter Team1 Name`)
var teamName2 = prompt(`Enter Team2 Name`)
var teamA = Number(prompt(`enter ${teamName1} score`));
var teamB = Number(prompt(`enter ${teamName2} score`));

if (teamA > teamB) {
  alert(`${teamName1} won`);
} else if (teamB > teamA) {
  alert(`${teamName2} won`);
} else {
  alert("Match is a tie");
}

document.write(`<h1>Type of Variable</h1>`)

var str = "Hello";
var num = 10;
var boolean = true;

document.write(`${str} is a ${typeof str}  <br>`);
document.write(`${num} is a ${typeof num}  <br>`);
document.write(`${boolean} is a ${typeof boolean}`);


var n = Number(prompt("Enter a number:"));

if (n % 2 === 0) {
  alert("Even number");
} else {
  alert("Odd number");
}

var Temp = Number(prompt("Enter temperature:"));

if (Temp > 40) {
  alert("It is too hot outside.");
} else if (Temp >= 30) {
  alert("The Weather today is Normal.");
} else if (Temp >= 20) {
  alert("Today's Weather is cool.");
} else if (Temp >= 10) {
  alert("OMG! Today’s weather is so Cool.");
}


var a = Number(prompt("First number:"));
var b = Number(prompt("Second number:"));
var op = prompt("Select The Operator (+, -, *, /, %)");

if (op === "+") { alert(`${a} + ${b} = ${a + b}`); }
else if (op === "-") { alert(`  ${a} - ${b} = ${a - b}`); }
else if (op === "/") { alert(` ${a} x ${b} = ${a * b}`); }
else if (op === "%") { alert(` ${a} % ${b} = ${a % b}`); }
else {
  alert(`plz select the given operator`)
}


var day= prompt(`Enter day name`)

if (day === "monday" ||day === "tuesday" ||day === "wednesday" ||day === "thursday" ||day === "friday"){
  alert(`it's a week day`)
}else if(day === "saturday"){
alert(`it's weekend`)
}else if(day === "sunday") {
alert(`Yay! It’s a holiday`)
}

var score = prompt(`Enter your score`)

if (score > 50) {
  alert(`You are passed`)
} else {
  alert(`Try again`)
}

var x = +prompt("Enter first number:");
var y = +prompt("Enter second number:");

if (x > y) {
  alert("The greater number is " + x);
} else if (y > x) {
 alert("The greater number is " + y);
} else {
  alert("Both are equal");
}


var code = prompt("Enter language code (en/es/de):");

if (code === "es") {
  alert("Hola Mundo");
} else if (code === "de") {
  alert("Hallo Welt");
} else {
  alert("Hello World");
}

var n = Number(prompt("Enter a number:"));

if (n > 0) {
 alert("Positive number");
} else if (n < 0) {
  alert("Negative number");
} else {
  dalerrt("Zero");
}

var numb = Number(prompt(`Enter a number`))
var noun = prompt(`Enter a noun`)

alert(`${numb} ${noun}s`)

document.write(`<h1><center> --END-- </center></h1>`)