// 9 - Data Structures, Modern Operators and Strings

// Iterables: arrays, strings, maps, sets. NOT objects!

// Plan (Part-2):
// Short Circuiting (&& and ||)
// The Nullish Coalescing Operator (??)
// Logical Assignment Operators
// Looping Arrays: The for-of Loop
// Enhanced Object Literals
// Optional Chaining (?.)
// Looping Objects: Object Keys, Values, and Entries
// Sets
// New operations to make Sets more useful
// Maps: Fundamentals
// Maps: Iteration
// Working with Strings - Part 1
// Working with Strings - Part 2
// Working with Strings - Part 3
// String Methods

'use strict';

//
//
// Data needed for a later exercise
// const flights =
//   '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// const italianFoods = new Set([
//   'pasta',
//   'gnocchi',
//   'tomatoes',
//   'olive oil',
//   'garlic',
//   'basil',
// ]);

// const mexicanFoods = new Set([
//   'tortillas',
//   'beans',
//   'rice',
//   'tomatoes',
//   'avocado',
//   'garlic',
// ]);

// Data needed for first part of the section
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },

  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery: function ({
    starterIndex = 1,
    mainIndex = 0,
    time = '20:00',
    address,
  }) {
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`,
    );
  },

  orderPasta: function (ing1, ing2, ing3) {
    console.log(
      `Here is your delicious pasta with ${ing1}, ${ing2} and ${ing3}`,
    );
  },

  orderPizza: function (mainIngredient, ...otherIngredients) {
    console.log(mainIngredient);
    console.log(otherIngredients);
  },
};

//
//
// Short Circuiting (&& and ||)
//
//

// && and || operators can use any data type, return any data type, and do short-circuiting

// Short-circuting means that
// if the first value is a truthy or falsy value,
// it will return that value immediately, without even evaluating the second value.

console.log(`----- Short Circuiting (&& and ||) -----`);

console.log('--- OR ---');

// The OR operator (||) returns the first truthy value it encounters, or the last value if all are falsy.

console.log(3 || 'Jonas'); // 3
console.log('' || 'Jonas'); // Jonas
console.log(true || 0); // true
console.log(undefined || null); // null

console.log(undefined || 0 || '' || 'Hello' || 23 || null); // Hello

const guests1 = restaurant.numGuests ? restaurant.numGuests : 10;
console.log(guests1); // 10

restaurant.numGuests = 23;
const guests2 = restaurant.numGuests || 10;
console.log(guests2); // 23

console.log('--- AND ---');

// The AND operator (&&) returns the first falsy value it encounters, or the last value if all are truthy.

console.log(0 && 'Jonas'); // 0
console.log(7 && 'Jonas'); // Jonas

console.log('Hello' && 23 && null && 'jonas'); // null

// Practical example

if (restaurant.orderPasta) {
  restaurant.orderPasta('mushrooms', 'spinach', 'onions');
}

// Another way to do it using short-circuiting
restaurant.orderPasta &&
  restaurant.orderPasta('mushrooms', 'spinach', 'onions');

//
// Nullish Coalescing Operator (??)
//

console.log(`----- Nullish Coalescing Operator (??) -----`);

restaurant.numGuests = 0;
const guests3 = restaurant.numGuests || 10;
console.log(guests3); // 10

// Nullish values are null and undefined (NOT 0 or '')

const guestCorrect = restaurant.numGuests ?? 10;
console.log(guestCorrect); // 0

//
//
// Logical Assignment Operators
//
//
console.log(`----- Logical Assignment Operators -----`);

const rest1 = {
  name: 'Capri',
  // numGuests: 20,
  numGuests: 0, // falsy value
};

const rest2 = {
  name: 'La Piazza',
  owner: 'Giovanni Rossi',
};

//
// OR assignment operator
//

// if the value of the property is falsy, it assigns the value on the right side of the operator to the property.

// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 10;

// rest1.numGuests ||= 10; // retuns 10 because rest1.numGuests is 0, which is a falsy value
// rest2.numGuests ||= 10;

//
// Nullish assignment operator
//

// if the value of the property is nullish (null or undefined), it assigns the value on the right side of the operator to the property.
//

rest1.numGuests ??= 10;
rest2.numGuests ??= 10;

console.log('1) rest1:', rest1);
console.log('rest2:', rest2);

//
// AND assignment operator
//

// if the value of the property is truthy, it assigns the value on the right side of the operator to the property.

// if the value of the property is falsy, it does nothing.
//

// rest1.owner = rest1.owner && '<ANONYMOUS>'; // returns Undefined because rest1.owner is undefined
// rest2.owner = rest2.owner && '<ANONYMOUS>';

rest1.owner &&= '<ANONYMOUS>';
rest2.owner &&= '<ANONYMOUS>';

console.log('2) rest1:', rest1);
console.log('rest2:', rest2);
