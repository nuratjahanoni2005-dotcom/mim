'use strict';

alert ("Hello Javascript");

console.log("Nusrat");

//operator//

let x = 5;
let y = 10;
let z = x + y;
console.log(z);

let a = 10;
let b = 15;
let c = 10;
let d = x + y + z;
console.log(d);

let e = 30;
let f = 20;
let g = e - f;
console.log(g);

let n = 23;
let o = 25;
let p = n * o;
console.log(p);

let k = 21;
let l = 19;
let m = k / l;
console.log(m);

let h = 16;
let i = 17;
let j = h % i;
console.log(j);

//loop//

for(i = 0; i<5; i++) {
    console.log(i);
}
for(let i= 0; i < 10; i++) {
    console.log(i);
}

//Arithmetic operation//

let u = 2;
let v = (100 + 200) * u;
console.log(v);

let oni = 3;
let nusrat = 4;
let jahan = (20*20) / nusrat;
console.log(jahan);

//premium//

const obj = {
    name: "mim",
    value: 100,
    isPremium: true
} ;

//=====!====//

let age = 18;
let bool = true;
console.log(bool);

let date = 20;
let month = true;
month = !month;
console.log(month);

//if,if else,else//

/*let marks  = 80;
let grade;
if (marks >= 90) {
    grade = "A+";
} else if (marks >= 80) {
    grade = "A";
}else if (marks >= 70) {
    grade = "B+";
}else if (marks >= 60) {
    grade = "B"; 
}else if (marks >= 50) {
    grade = "C";
}else {
    grade = "F";
}
console.log("your grade is:" + grade);*/


/*let marks = 100;
let grade;
if (marks >= 90) {
    grade = "A+";
}else if (marks >= 80) {
    grade = "A";
}else if (marks >= 70) {
    grade = "B+";
}else if (marks >= 60) {
    grade = "B"
}else if (marks >= 50) {
    grade = "C";
}else {
    grade = "F";
}
console.log("your grade is:" + grade);*/

let marks = 100;
if (marks >= 90) {
    console.log ("A+");
}if (marks >= 80) {
    console.log ("A");
}if (marks >= 70) {
    console.log ("B+");
}if (marks >= 60) {
    console.log ("B");
}if (marks >= 50) {
    console.log ("C");
}

//switch case

let color = "red";
switch (color) {
    case "red":
    console.log ("stop");
    break;
    case "green":
    console.log ("Go");
    break;
    case "yellow":
    console.log ("wait");
    break;
    default:
    console.log ("unknown color");
}

//function Addition

function sum (a , b) {
    return a + b;
}
let result = sum(5,4);
console.log (result);

//function subtraction

function sub3 (x , y , z) {
    return x - y - z;
    
}
let value = sub3 (4,3,5);
console.log (value);

//function Division

function div(m , n) {
    return (m / n);
}
let number = div (8 , 4);
console.log (number);

//function Multiplication

function mul (k,l) {
  return k * l;
}
let multi = mul (6 , 6);
console.log (multi);

//recursive function 

function countdown (num) {
    if (num === 4) {
        console.log (num);
        console.log ('done');
        return
    }
    console.log (num);
    console.log (num-2);
}
countdown (4);

//callback function

function main(value, cb) {
  console.log(" main:", value);
  return cb(value + 1);
}

function callback(value) {
  console.log("callback:", value);
  return value * 2;
}

let result1 = main(5, callback);
console.log("Result:", result1);



function mahabub (amount, cb) {
    console.log(amount);        
    let newAmount = amount - 10; 
    cb(newAmount);               
}

function emon(amount) {
    console.log(amount);        
}
mahabub(500, emon);
