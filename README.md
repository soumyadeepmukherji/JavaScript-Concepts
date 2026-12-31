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
