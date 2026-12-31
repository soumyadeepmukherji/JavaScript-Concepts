/***********************
 DATATYPES
 ************************/

//Primitives
let name = "John"; // String
let age = 30; // Number
let isStudent = false; // Boolean
let nullValue = null; // Null
let undefinedValue; // Undefined

let id1 = Symbol(123) // Symbol
let id2 = Symbol(123)
console.log(id1 === id2) // false

let a = Symbol(5)
let b = a
console.log(a === b); // true

/* Symbol are use to create unique primitive Value */

// Not a number
console.log(typeof(NaN)) // number

//Non-Primitives
let person = {firstName: "John", lastName: "Doe", age: 30}; // Object
let numbers = [1, 2, 3, 4, 5]; // Array . Array are objects in javascript
function greet() { // Function
    console.log("Hello, World!");
}   
greet();

// Swallow Copy
/* Create new outer object but nested object remain shared reference */
const obj1 = {
    name: 'abc',
    address: {
        city: 'Bangluru',
        pin: 'AAAAAAA'
    }
}
const obj2 = {...obj1}
obj2.address.city = 'Kolkata'
console.log('original : ',obj1)
console.log('Copied : ',obj2)
// original :  { name: 'abc', address: { city: 'Kolkata', pin: 'AAAAAAA' } }
// Copied :  { name: 'abc', address: { city: 'Kolkata', pin: 'AAAAAAA' } }

// Deep Copy
/* Create independent copies of nested object too */
const item1 = {
    name: 'xyz',
    product: {
        quantity: 5,
        color: 'red'
    }
}
const item2 = JSON.parse(JSON.stringify(item1))
item2.product.color = 'blue'
console.log('original : ',item1)
console.log('Copied : ',item2)
// original :  { name: 'xyz', product: { quantity: 5, color: 'red' } }
// Copied :  { name: 'xyz', product: { quantity: 5, color: 'blue' } }