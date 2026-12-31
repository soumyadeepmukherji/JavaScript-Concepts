/*******************************
 Type Conversion
 *******************************/

// Explicit Type
console.log(String(542)) // "542"
console.log(String("www")) // "www"
console.log(String(false)) // "false"

console.log(Number("abc")) // NaN
console.log(Number("123")) // 123
console.log(Number(true)) // 1

console.log(Boolean(1)) // true
console.log(Boolean("")) // false
console.log(Boolean("false")) // true

// Type Coercion
console.log(10 + "20"); // "2010"
console.log(10 - "5"); // 5
console.log(true + false); // 1
console.log(Number("Hello")); // NaN
console.log(Boolean([])); // true
console.log(Boolean("")); // false
console.log(null == undefined); // true
console.log(null === undefined); // false

/* Exception */
console.log([] + []); // ""

console.log([] + {}); // "[object Object]"

console.log({} + []); // "[object Object]"