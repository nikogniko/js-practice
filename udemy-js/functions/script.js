// 10 - Closer Look at Functions

// Plan:

// Default Parameters
//

'use strict';

//
// Default Parameters
//

console.log(`----- Default Parameters -----`);

const bookings = [];

const createBooking = function (
  flightNum,
  numPassengers = 1,
  price = 199 * numPassengers, // can use previous parameters to set default values
) {
  // numPassengers ||= 1; // old way of setting default values

  const booking = {
    flightNum,
    numPassengers,
    price,
  };
  console.log(booking);
  bookings.push(booking);
};

createBooking('LH123');
createBooking('LH123', 2, 800);
createBooking('LH123', 2);
createBooking('LH123', undefined, 1000);

//
// How Passing Arguments Works: Value vs Reference
//

// In JavaScript we can't pass values BY reference, but we can pass a reference to the function.
// However, if we do that with objects (not primitives) and change the properties of the object inside the function, that will affect the original object outside of the function.
// But that is not the same as passing by reference, because we can't change the reference itself, only the properties of the object.
// we still pass just a value, not the reference itself, but that value is a reference to the object in memory.

console.log(`----- How Passing Arguments Works: Value vs Reference -----`);

const flight = 'LH234';
const jonas = {
  name: 'Jonas Schmedtmann',
  passport: 24739479284,
};

// This function will not change the flight variable outside of the function because it is a primitive value (string), so we pass a copy of its value.

// However, for the passenger object, we pass a copy of its reference to the object in memory (not literally "by reference").
// Mutating its properties inside the function affects the original object outside

const checkIn = function (flightNum, passenger) {
  flightNum = 'LH999';
  passenger.name = 'Mr. ' + passenger.name;

  console.log(flightNum);
  console.log(passenger);

  if (passenger.passport === 24739479284) {
    console.log('Check in');
  } else {
    console.log('Wrong passport!');
  }
};

checkIn(flight, jonas);
console.log(flight);
console.log(jonas);

//
const newPassport = function (person) {
  person.passport = Math.trunc(Math.random() * 100000000000);
};

// This will change the passport number of the jonas object, which will cause the checkIn function to fail because the passport number no longer matches.

newPassport(jonas);
checkIn(flight, jonas);

//
//
// Functions Accepting Callback Functions
//
//

// JS uses callbacks all the time
// Callback functions allow us to create abstractions, hiding the details of some code implementation from the user, so that they can use it without knowing how it works internally.

console.log(`----- Functions Accepting Callback Functions -----`);

const oneWord = function (str) {
  return str.replaceAll(' ', '').toLowerCase();
};

const upperFirstWord = function (str) {
  const [first, ...others] = str.split(' ');
  return [first.toUpperCase(), ...others].join(' ');
};

// Higher-order function
const transformer = function (str, fn) {
  console.log(`Original string: ${str}`);
  console.log(`Transformed string: ${fn(str)}`);

  console.log(`Transformed by: ${fn.name}`);
};

transformer('JavaScript is the best!', upperFirstWord); // JAVASCRIPT is the best!

transformer('JavaScript is the best!', oneWord); // javascriptisthebest!

//

const high5 = function () {
  console.log('👋');
};

document.body.addEventListener('click', high5);

['Jonas', 'Martha', 'Adam'].forEach(high5);

//
//
// Functions Returning Functions
//
//

console.log(`----- Functions Returning Functions -----`);

const greet = function (greeting) {
  return function (name) {
    console.log(`${greeting} ${name}`);
  };
};

// returns a function that takes a name and logs "Hey <name>"
const greeterHey = greet('Hey');

// that works because the returned function has access to the greeting variable in the outer function's scope, even after the outer function has finished executing (closure).

greeterHey('Jonas');
greeterHey('Sarah');

greet('Hello')('Steve'); // Hello Steve

const greeterHello = greet('Hello');
greeterHello('Mike');

// Arrow function (although this is a slightly confusing approach)

const greetArrow = greeting => name => console.log(`${greeting} ${name}`);

greetArrow('Welcome')('Anna');
