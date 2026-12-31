# JavaScript-Concepts
Documenting my JavaScript learning journey through concepts, code examples, and hands-on practice.

## JavaScript
JavaScript is a high-level, dynamic programming language used to make interactive web application.

Features of JavaScript : 
- Highlevel Language
- Dynamic Language
- Asynchronous & single threaded Language

## JavaScript Variable
A variable is a named binding used to store or reference a value .

In JavaScript there are 3 way to declare variable : 
- var
- let
- const

1. var is function-scope, it can be reassigned or redeclared and initial value is undefined while Hosting.
2. let is block-scope, it can reassigned but can't be redeclared in same scope and remain uninitialized while Hosting , stay in TDZ
3. const is block-scope, neither it can be reassigned or redeclared, 

## Hosting
Javascript process the variable declaration before executing the code.

## TDZ Temporal Dead Zone
The period between entering a scope and initializing a let & const declaration, During which accessing that variable throws a RefferenceError

## JavaScript Data Types
Data Type defines the kind of value a variable holds
Javascript automatically determines the type of value - this is called Dynamic typing

JavaScript have 2 Data Types :

1. Primitive Types
- String
- number
- boolean
- undefine
- null
- BigInt
- Symbol

2. Non-Primitive / Reference Types
- Array
- Object
- Funtion

## Type Conversion
Changing value form one data type to another

JavaScript has two types of conversion:
1. Explicit Type Conversion
2. Implicit Type Conversion (Type Coercion)

Values are categorized into:
- Truthy: Behave like true.
- Falsy: Behave like false.

** Falsy Value : false, 0, -0, 0n, "", null, undefine, NaN

** Empty array [] and empty object {} are truthy in JavaScript. They are not falsy just because they contain no data.

``` 
console.log("5" + 2); // "52"

console.log("5" - 2); // 3

console.log("5" * "2"); // 10

console.log(true + true); // 2

console.log([] + []); // ""

console.log([] + {}); // "[object Object]"

console.log({} + []); // "[object Object]"

console.log(null == undefined); // true

console.log(null === undefined); // false

console.log(Boolean("false")); // true

```

## Short-circuit evaluation
- && returns the first falsy operand, or the last operand if all are truthy.
- || returns the first truthy operand, or the last operand if all are falsy.

```
console.log(0 || 10); // 10
console.log(0 ?? 10); // 0
```
| Operator | Uses fallback when |
|---|---|
| || | Value is falsy |
| ?? | Value is null or undefined |

