// 9 - Data Structures, Modern Operators and Strings

// Iterables: arrays, strings, maps, sets. NOT objects!

// Plan (Part-3):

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
const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const openingHours = {
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  [weekdays[4]]: {
    open: 11,
    close: 23,
  },
  [weekdays[5]]: {
    open: 0, // Open 24 hours
    close: 12 + 12, // it will compute this
  },
};

const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  // ES6 enhanced object literals
  openingHours,

  // we no longer need the function keyword when defining methods in an object literal

  // order: function (starterIndex, mainIndex)

  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery({ starterIndex = 1, mainIndex = 0, time = '20:00', address }) {
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`,
    );
  },

  orderPasta(ing1, ing2, ing3) {
    console.log(
      `Here is your delicious pasta with ${ing1}, ${ing2} and ${ing3}`,
    );
  },

  orderPizza(mainIngredient, ...otherIngredients) {
    console.log(mainIngredient);
    console.log(otherIngredients);
  },
};

//
//
// Sets
//
//

// SET is a collection of unique values.

// It can hold any type of value, whether primitive or object references.

// Sets are iterable, so we can loop over the elements of a set, BUT they do not have indexes.

// Sets are also ordered, so we can use the for-of loop to loop over the elements of a set in insertion order.

console.log(`----- Sets -----`);

const ordersSet = new Set(['Pasta', 'Pizza', 'Pasta', 'Pizza', 'Risotto']);

console.log(ordersSet); // Set(3) { 'Pasta', 'Pizza', 'Risotto' }

console.log(new Set('Jonas')); // Set(5) { 'J', 'o', 'n', 'a', 's' }

console.log(ordersSet.size); // 3

console.log(ordersSet.has('Pasta')); // true
console.log(ordersSet.has('Burger')); // false

ordersSet.add('Garlic Bread');
console.log(ordersSet); // Set(4) { 'Pasta', 'Pizza', 'Risotto', 'Garlic Bread' }

ordersSet.delete('Pasta');
console.log(ordersSet); // Set(3) { 'Pizza', 'Risotto', 'Garlic Bread' }

// ordersSet.clear();

// console.log(ordersSet); // Set(0) { }

for (const order of ordersSet) {
  console.log(order);
}

// Example
const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter'];
const staffUnique = new Set(staff);
console.log(staffUnique); // Set(3) { 'Waiter', 'Chef', 'Manager' }

const staffUniqueArray = [...new Set(staff)];
console.log(staffUniqueArray); // [ 'Waiter', 'Chef', 'Manager' ]

// Way to get the number of unique elements in an array (!)

console.log(
  new Set(['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter']).size,
); // 3

// Way to get the number of unique characters in a string (!)

console.log(new Set('jonasschmedtmann').size); // 11

//
// New operations to make Sets more useful
//

console.log(`----- New operations to make Sets more useful -----`);
