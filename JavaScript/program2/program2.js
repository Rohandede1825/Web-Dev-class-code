let a =10;
let b =10;
let c = a + b;

console.log("The sum of a and b is: " + c);


if(c > 25) {
    console.log("The sum is greater than 25");
} else {
    console.log("The sum is less than or equal to 25");
}

for(let i = 0; i <= 5; i++) {
    console.log("Iteration number: " + i);
}

while(c < 30) {
    c++;
    console.log("Incrementing c: " + c);
}

function multiply(x, y) {
    return x * y;
}

let result = multiply(a, b);
console.log("The product of a and b is: " + result);

let array = [1, 2, 3, 4, 5];

for(let i = 0; i < array.length; i++) {
    console.log("Array element at index " + i + ": " + array[i]);
}


let booleanValue = true;

let stringValue = "Hello, World!";

let integerValue = 42;


function greet() {
   console.log("Hello, !");
}

greet();


