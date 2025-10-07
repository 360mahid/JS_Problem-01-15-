// Section A: Short Question


//Question no 01: Define Variable in JavaScript with an example.
// Ans:
let name = "mahid"


// 02 no: What is an Object? Write a simple example.
// Ans:
// An Object is a variable jekhane se akadhik variables rakhe.
let person = {
    name : "mahid",
    age : 21
}


// 03 no: What is an array? Give one example.
// Ans:
// An Array is an object type ja data collections store kore.
let excecorirs = ["monitor", "mouse", "keyboard"];

// 04 no: What is a Function and why is it used?
// Ans:
// A Function is an object, jeta code store kore, declare korle output prodan kore.
function great {
    colsol.log("21 no done")
}

// 05 no: Define Loop in JavaScript and write an example using 'for' loop.
// Ans:
for (let m = 1; m <=10 ; m++) {
    console.log(m)
}


// Section B: Code Output


// 06 no: let x = 5; let y = '5'; console.log(arr);
let x = 5;
let y = '5';

console.log("x == y:", x == y);   // true
console.log("x === y:", x === y); // false
// output: x == y: true & x === y: false


// 07 no: let arr = [1,2,3]; arr.pop(); arr.push(4); console.log(arr);
let arr = [1, 2, 3];
arr.pop();
arr.push(4);

console.log(arr);
// output: 1, 2, 4


// 08 no: let obj = {name: 'John", age: 25}; console.log(obj.name);
let obj = {
    name: 'John',
    age: 25
};
console.log(obj.name);
// output: 'Jhon'


// 09 no: let numbers = [2,4,6,8]; console.log(numbers[2]);
let numbers = [2,4,6,8];
console.log(numbers[2]);
// output: 6


// 10 no: let text = 'JavaScript'; console.log(text.slice(4, 10));
let text = 'Javascript';
console.log(text.slice(4, 10));
// output: script


// Section C: Coding Problem

// 11 no: Write a function isEven(num) that returns true if the nmber is even, otherwise false.
let num = 4;

function isEven(num) {
    if (num % 2 === 0) {
        return true;
    }
    else {
        return false
    }
}

console.log(isEven(num));
// output: true


// 12 no: Write a function sumArray(arr) that returns the sum of all numbers in an array.
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
let numbers = [10, 20, 30, 40];
let result = sumArray(numbers);

console.log(result);
// output: 100


// 13 no: Write a program to count how many even numbers are in an array.
function countEvenNumbers(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      count++;
    }
  }
  return count;
}
let numbers = [1, 2, 3, 4, 5, 6];
let evenCount = countEvenNumbers(numbers);

console.log(evenCount);
// output: 3


// 14 no: Write a function that returns the largest number from an array of numbers.
function largestNumber(arr) {
  let max = arr[0]; 
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];  
    }
  }
  return max;
}

let numbers = [10, 25, 7, 99, 56];
console.log(largestNumber(numbers));
// Output: 99