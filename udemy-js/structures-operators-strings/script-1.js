// 9 - Data Structures, Modern Operators and Strings

// Iterables: arrays, strings, maps, sets. NOT objects!

// Plan (Part-1):
// Destructuring Arrays
// Destructuring Objects
// The Spread Operator
// Rest Pattern and Parameters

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
//
// Spread operator
//
//

//  The spread operator allows us to "spread" the elements of an array into a new array.

// Multiple values separated by a comma are usually only expected
// - when we pass arguments into a function or
// - when we build a new array.

console.log(`----- Spread Operator -----`);

const arr1 = [7, 8, 9];
const badNewArr = [1, 2, arr1[0], arr1[1], arr1[2]];

console.log('Bad new array:', badNewArr);

// The spread operator allows us to "spread" the elements of an array into a new array
const goodNewArr = [1, 2, ...arr1];
console.log('Good new array:', goodNewArr);

// We'll get separate elements of the array, not the array itself
console.log(...goodNewArr);

//
const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log('New menu:', newMenu);

// Copying arrays
const mainMenuCopy = [...restaurant.mainMenu];
console.log('Main menu copy:', mainMenuCopy);

// Joining 2 arrays
const joinedArrays = [...restaurant.starterMenu, ...restaurant.mainMenu];
console.log('Joined arrays:', joinedArrays);

// Iterable
const str = 'Jonas';
const letters = [...str, ' ', 'S.'];
console.log('Letters:', letters); // ['J', 'o', 'n', 'a', 's', ' ', 'S.']

// Real-world example
const ingredients = [
  //   prompt("Let's make pasta! Ingredient 1?"),
  //   prompt('Ingredient 2?'),
  //   prompt('Ingredient 3?'),
];

console.log(ingredients);

restaurant.orderPasta(...ingredients);

// Objects are not iterables, so the spread operator does not work on objects. However, we can use the spread operator to create a new object by copying properties from an existing object.

const newRestaurant = { ...restaurant, founder: 'Giuseppe', foundedIn: 1998 };

console.log('New restaurant:', newRestaurant);

const restaurantCopy = { ...restaurant };
restaurantCopy.name = 'Ristorante Roma';
console.log('Restaurant copy:', restaurantCopy.name);
console.log('Original restaurant name:', restaurant.name);

//
//
// Rest pattern and parameters
//
//

// Rest pattern looks exactly like the spread operator, but it does the opposite of the spread operator.

// The rest pattern collects multiple elements and packes them into an array.

// Uses on the left side of the = sign

console.log(`----- Rest Pattern and Parameters -----`);

// 1) Destructuring

// SPREAD, because on the RIGHT side of the = sign

const arr0 = [1, 2, ...[3, 4]];

// REST, because on the LEFT side of the = sign

const [a0, b0, ...others] = [1, 2, 3, 4, 5];
console.log(a0, b0, others); // 1 2 [3, 4, 5]

// Combining them

const [pizza, , risotto, ...otherFoods] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];

console.log(pizza, risotto, otherFoods);

// Objects

const { sat, ...weekdays } = restaurant.openingHours;

console.log('Opening hours:', restaurant.openingHours);
console.log('Saturday:', sat);
console.log('Weekdays:', weekdays);

// 2) Functions

const add = function (...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  console.log('Sum:', sum);
  return sum;
};

add(2, 3); // 5
add(5, 3, 7, 2); // 17
add(8, 2, 5, 3, 2, 1, 4); // 25

const x0 = [23, 5, 7];
add(...x0); // 35

// Real-world example

restaurant.orderPizza('mushrooms', 'onion', 'olives', 'spinach');

restaurant.orderPizza('mushrooms'); // only one argument, the rest parameter will be an empty array
