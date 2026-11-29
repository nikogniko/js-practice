//  How JavaScript Works Behind the Scenes

// Plan:
// - Execution Contexts and the Call Stack
// - Scoping and the Scope Chain
// - Hoisting and the Temporal Dead Zone
// - The this Keyword
// - Regular functions vs. Arrow functions
// - Arguments keyword
// - Object References in Practice (Shallow vs Deep Copies)

'use strict';

// Global Execution Context (GEC) is created when the JavaScript engine first starts executing the code. It is the default execution context, and it is created for the entire script. It contains the global object (window in browsers) and the this keyword (which points to the global object).

// The Call Stack is a data structure that keeps track of the execution contexts in the order they are created. When a function is called, a new execution context is created and pushed onto the call stack. When the function returns, the execution context is popped off the call stack.

// The Scope Chain is a mechanism that allows functions to access variables from their parent scopes. When a function is called, it creates a new execution context, and the scope chain is created by linking the current execution context to its parent execution context. This allows the function to access variables from its parent scopes.

// Component of an execution context:
// 1. Variable Environment (VE) - contains all the variables and functions defined in the current execution context
// 2. Scope Chain - contains references to the variable environments of all parent execution contexts
// 3. this Keyword - contains a reference to the object that is executing the current function

//// Execution Contexts and the Call Stack    /////
//// Scope and the Scope Chain                /////

function calcAge(birthYear) {
  const age = 2037 - birthYear;
  //console.log(firstName); // can access variables from parent scope

  function printAge() {
    let output = `${firstName}, you are ${age}, born in ${birthYear}`;
    console.log(output);

    if (birthYear >= 1981 && birthYear <= 1996) {
      var millennial = true; // var is function scoped, so it is accessible outside of this block

      const firstName = 'Steven'; // const is block scoped, so it is not accessible outside of this block

      const str = `Oh, and you're a millennial, ${firstName}`;
      console.log(str);

      function add(a, b) {
        return a + b;
      }

      output = 'NEW OUTPUT!'; // reassigning a variable from the parent scope
    }

    console.log(millennial); // true, because var is function scoped

    //console.log(add(2, 3)); // ReferenceError: add is not defined, because function declarations are block scoped in strict mode
    // without strict mode, this would work, because function declarations are hoisted to the top of their scope, but in strict mode, they are block scoped

    console.log(output); // NEW OUTPUT!, because output was reassigned in the if block, and it is accessible here because it is in the same function scope
  }

  printAge();
  return age;
}

const firstName = 'Jonas';
console.log(calcAge(1991));

//console.log(age); // ReferenceError: age is not defined
//printAge(); // ReferenceError: printAge is not defined

//
//
//// Hoisting and the Temporal Dead Zone (TDZ) /////
//

// Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their scope before code execution. This means that you can use variables and functions before they are declared in the code. However, only function declarations and var variables are hoisted, while let and const variables are not hoisted and will throw a ReferenceError if accessed before declaration.

console.log('----- Hoisting and the Temporal Dead Zone (TDZ) -----');

// Variables

console.log(x); // undefined, because var is hoisted to the top of the scope
var x = 5;
console.log(x);

//console.log(y); // ReferenceError: Cannot access 'y' before initialization, because let is not hoisted
let y = 10;
console.log(y);

// console.log(z); // ReferenceError: Cannot access 'z' before initialization, because const is not hoisted
const z = 15;
console.log(z);

//
// true, because var variables are added as properties to the global object (window in browsers)
console.log(x === window.x);

// false, because let and const variables are not added as properties to the global object
console.log(y === window.y);
console.log(z === window.z);

// Functions

console.log(addDecl(4, 3)); // 5, because function declarations are hoisted to the top of the scope

//console.log(addExpr(4, 3)); // ReferenceError: Cannot access 'addExpr' before initialization, because function expressions are not hoisted

//console.log(addArrow(2, 3)); // ReferenceError: Cannot access 'addArrow' before initialization, because arrow functions are not hoisted

function addDecl(a, b) {
  return a + b;
}

const addExpr = function (a, b) {
  return a + b;
};

const addArrow = (a, b) => a + b;

//
//
/// The this Keyword    /////
//

// The this keyword is a special variable that is created for every execution context. It is a reference to the object that is executing the current function. The value of this depends on how the function is called, and it can be different in different contexts.

// this is NOT static and its value is only assigned when a function is actually called.
// It points to the object that is calling the function

// in strict mode This = undefined in regular functions,
// and This = window in non-strict mode

// arrow functions do not get their own this keyword, they inherit it from the parent scope

//event listener callbacks get their this keyword set to the element that the event handler is attached to

console.log('----- The this Keyword -----');

console.log(this); // window object, because this is in the global execution context

const calcAge2 = function (birthYear) {
  console.log(2037 - birthYear);
  console.log(this); // undefined, because this is in a regular function in strict mode
};

calcAge2(1991);

const calcAgeArrow = birthYear => {
  console.log(2037 - birthYear);
  console.log(this); // lexical this, because this is in an arrow function, and it inherits this from the parent scope (global execution context), so it points to the window object
};

calcAgeArrow(1991);

const jonas = {
  year: 1991,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);
  },
};

jonas.calcAge(); // jonas object, because this is in a method, and it points to the object that is calling the method

const matilda = {
  year: 2017,
};

matilda.calcAge = jonas.calcAge; // method borrowing, matilda object now has a calcAge method that points to the same function as jonas.calcAge

matilda.calcAge(); // matilda object, because this is in a method, and it points to the object that is calling the method

const f = jonas.calcAge; // function reference, f now points to the same function as jonas.calcAge

//f(); // Uncaught TypeError: Cannot read properties of undefined (reading 'year'), because this is in a regular function, and it points to undefined in strict mode

//
//
// Regular functions vs. Arrow functions
//
//

console.log(`----- Regular functions vs. Arrow functions -----`);

// we should never use arrow functions as METHODS, because they do not have their own THIS keyword, and they inherit it from the parent scope (global execution context), so it points to the window object

// so in METHODS we should always use REGULAR FUNCTIONS (name: function() {} or function name() {})

const jonas2 = {
  firstName: 'Jonas',
  year: 1991,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);

    // Solution 1: use a regular function, and store the value of THIS in a variable (self or that), because THIS in a regular function points to undefined in strict mode

    const self = this; // self or that, because this is in a regular function, and it points to the jonas2 object

    const isMillennial = function () {
      // console.log(this); // undefined, because this is in a regular function, and it points to undefined in strict mode

      console.log(self);
      console.log(self.year >= 1981 && self.year <= 1996);
    };
    isMillennial();

    // Solution 2: use an arrow function inside the method, because arrow functions do not have their own this keyword, and they inherit it from the parent scope (jonas2 object), so it points to the jonas2 object

    const isMillennialArrow = () => {
      console.log(this); // arrow function here inherits THIS from the parent scope (jonas2 object), so it points to the jonas2 object
      console.log(this.year >= 1981 && this.year <= 1996);
    };
    isMillennialArrow();
  },

  //greet: () => console.log(`Hey ${this.firstName}`),

  // undefined, because this is in an arrow function, and it inherits this from the parent scope (global execution context), so it points to the window object

  greet: function () {
    console.log(this);
    console.log(`Hey ${this.firstName}`);
  },
};

jonas2.greet(); // jonas2 object, because this is in a method, and it points to the object that is calling the method

jonas2.calcAge(); // jonas2 object, because this is in a method, and it points to the object that is calling the method

//
// Arguments keyword
//

const addExpr2 = function (a, b) {
  console.log(arguments);
  return a + b;
};

addExpr2(2, 3);
addExpr2(2, 3, 4, 5); // arguments keyword is an array-like object that contains all the arguments passed to the function

const addArrow2 = (a, b) => {
  //console.log(arguments); // ReferenceError: arguments is not defined in arrow functions (!!!)
  return a + b;
};

addArrow2(2, 3);

//
//
// Object References in Practice (Shallow vs Deep Copies)
//
//

console.log(
  `----- Object References in Practice (Shallow vs Deep Copies) -----`,
);

// we cann't reassign --const-- values but we can
// -- change the properties -- of const objects,
// because the reference to the object in memory is still the same

// SHALLOW COPY: when we copy an object, we only copy the first-level properties of the object, not the nested objects. This means that if we change a property of the copied object, it will also change the property of the original object, because they both point to the same nested objects in memory.

// Example of shallow copy:
// {... object} - spread operator
// copy only the first-level properties of the object, not the nested objects

// DEEP COPY: when we copy an object, we create a new object in memory, and get a full copy of the all properties of the original object to the new object. This means that if we change a property of the copied object, it will not change the property of the original object, because they are two different objects in memory.

// Example of deep copy:
// structuredClone(object) - built-in function that creates a deep copy of an object
// copy all the properties of the original object to the new object, including the nested objects, except for functions, symbols, and non-enumerable properties

const jessica = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
};

function marryPerson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson;
}

const married2Jessica = marryPerson(jessica, 'Davis');

const marriedJessica = jessica; // this is a reference to the same object in memory, not a copy of the object

//marriedJessica.lastName = 'Watson'; // this changes the lastName property of the original object, because marriedJessica is a reference to the same object in memory

console.log('Before marriage:', jessica);
console.log('After marriage:', marriedJessica);

const jessica2 = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
  family: ['Alice', 'Bob'],
};

// Shallow copy

const jessicaCopy = { ...jessica2 }; // this is a shallow copy of the object, because it only copies the properties of the object, but not the nested objects (like the family array)

jessicaCopy.lastName = 'Davis'; // this changes the lastName property of the copy, but not the original object

jessicaCopy.family.push('Mary');
jessicaCopy.family.push('John');
// this changes the family array of the copy, but also affects the original object, because the family array is a reference to the same array in memory

console.log('Before copy:', jessica2);
console.log('After copy:', jessicaCopy);

// Deep copy

const jessicaClone = structuredClone(jessica2); // this is a deep copy of the object, because it creates a new object in memory, and copies all the properties of the original object to the new object

jessicaClone.family.push('Mary');
jessicaClone.family.push('John');

console.log('Before clone:', jessica2);
console.log('After clone:', jessicaClone);

//
// Structural Sharing
//

const jessica3 = {
  firstName: 'Jessica',
  family: ['Alice', 'Bob'],
  address: { city: 'Kyiv', zip: '01001' },
};

// Update family and address without changing the original object and without a heavy deep clone:
const updatedJessica = {
  ...jessica3,
  family: [...jessica3.family, 'Mary'],
  address: {
    ...jessica3.address,
    city: 'Lviv',
  },
};

console.log('Original:', jessica3);
console.log('Updated:', updatedJessica);
