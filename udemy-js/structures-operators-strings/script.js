// 9 - Data Structures, Modern Operators and Strings

// Plan:
// Destructuring Arrays
// Destructuring Objects
// The Spread Operator
// Rest Pattern and Parameters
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
};

console.log(`----- Destructuring Arrays -----`);

const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x, y, z] = arr; // Destructuring assignment

console.log(x, y, z);
console.log(arr);

//

// it will take the first two elements of the array
const [first, second] = restaurant.categories;
console.log(first, second); // Italian Pizzeria

// skip the second element
let [main, , third] = restaurant.categories;
console.log(main, third); // Italian Vegetarian

//
// Swithing variables
//

// more complicated way:
// const temp = main;
// main = third;
// third = temp;

// destructuring way:
[main, third] = [third, main];

console.log(main, third); // Vegetarian Italian

// Receiving 2 return values from a function

const [starter, mainCourse] = restaurant.order(2, 0);
console.log(starter, ',', mainCourse); // Garlic Bread , Pizza

//
// Nested destructuring
//

const nested = [2, 4, [5, 6]];
// const [i, , j] = nested;
// console.log(i, j); // 2  [5, 6]

const [i, , [j, k]] = nested;
console.log(i, j, k); // 2 5 6

//
// Default values
const [p = 1, q = 1, r = 1] = [8, 9];
console.log(p, q, r); // 8 9 1

//
//
// Destructuring objects
//
//

console.log(`----- Destructuring Objects -----`);

const { name, openingHours, categories } = restaurant;

console.log(name, openingHours, categories);

// Renaming variables

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;

console.log(restaurantName, hours, tags);

// Setting default values

const { menu = [], starterMenu: starters = [] } = restaurant;

console.log(menu, starters); // [] (default value) ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad']

// Mutating variables

let a1 = 111;
let b1 = 999;
const obj = { a: 23, b: 7, c: 14 };

// To mutate the variables a and b, we need to wrap the assignment in parentheses
({ a: a1, b: b1 } = obj);

console.log(a1, b1); // 23 7

// Nested objects

const {
  fri: { open: op, close: cl },
} = openingHours;

console.log(op, cl); // 11 23

// Useful for functions that take an object as an argument and then destructure it in the function signature
// -> metod orderDelivery in the restaurant object

console.log(
  `--- Calling the orderDelivery method in the restaurant object with an object as an argument:`,
);

restaurant.orderDelivery({
  time: '22:30',
  address: 'Via del Sole, 21',
  mainIndex: 2,
  starterIndex: 2,
});

restaurant.orderDelivery({
  address: 'Via del Sole, 21',
  starterIndex: 1,
});

//
// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);
