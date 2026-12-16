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
//
// New operations to make Sets more useful
//
//

console.log(`----- New operations to make Sets more useful -----`);

console.log('Italian foods: ', italianFoods);
console.log('Mexican foods: ', mexicanFoods);

//
// INTERSECTION method
//
// common elements between two sets

const commonFoods = italianFoods.intersection(mexicanFoods);

console.log('Common foods between them (Intersection): ', commonFoods); // tomatoes, garlic

console.log('Spread of common foods: ', ...commonFoods);

//
// UNION method
//
// first set plus second set (without the duplicates of common elements)

const italianMexicanFusion = italianFoods.union(mexicanFoods);

console.log('Italian-Mexican fusion foods (Union): ', italianMexicanFusion); // pasta,gnocchi,tomatoes,olive oil,garlic,basil,tortillas,beans,rice,avocado

// Another way to get the union of two sets is to use the spread operator and the Set constructor:

console.log([...new Set([...italianFoods, ...mexicanFoods])]);

//
// DIFFERENCE method
//
// first set minus second set (without the common elements)

const uniqueItalianFoods = italianFoods.difference(mexicanFoods);

console.log('Unique Italian foods (Difference): ', uniqueItalianFoods); // pasta,gnocchi,olive oil,basil

const uniqueMexicanFoods = mexicanFoods.difference(italianFoods);

console.log('Unique Mexican foods (Difference): ', uniqueMexicanFoods); // tortillas,beans,rice,avocado

//
// SYMMETRIC DIFFERENCE method
//
// first and second set minus the common elements

const uniqueItalianAndMexicanFoods =
  italianFoods.symmetricDifference(mexicanFoods);

console.log(
  'Unique Italian and Mexican foods (Symmetric Difference): ',
  uniqueItalianAndMexicanFoods,
); // pasta,gnocchi,olive oil,basil,tortillas,beans,rice,avocado

//
// DISJOINT method (isDisjointFrom)
//
// checks if two sets have no elements in common
// (if the one set contains the other set)

console.log(
  'Does italianFoods not contain any elements from mexicanFoods?',
  italianFoods.isDisjointFrom(mexicanFoods),
); // false

//
//
// Maps: Fundamentals
//
//

// A MAP is a collection of keyed data items, just like an Object. But the main difference is that Map allows keys of any type.

// We can use the set method to add elements to a Map. The set method returns the map itself, so we can chain the set method.

// A Map is also an iterable, so we can loop over the elements of a Map, BUT they do not have indexes.

console.log(`----- Maps: Fundamentals -----`);

const rest = new Map();

// SET and GET methods
//

rest.set('name', 'Classico Italiano');
rest.set(1, 'Firenze, Italy');
console.log(rest.set(2, 'Lisbon, Portugal')); // returns the map itself, so we can chain the set method

rest
  .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
  .set('open', 11)
  .set('close', 23)
  .set(true, 'We are open :D')
  .set(false, 'We are closed :(');

console.log('Name property:', rest.get('name')); // Classico Italiano
console.log('Open status:', rest.get(true)); // We are open :D
console.log('Location property:', rest.get(1)); // Firenze, Italy

const time = 8;
const isOpen = time > rest.get('open') && time < rest.get('close');
console.log('Is open:', isOpen); // true
console.log('Open status (Reading By Boolean):', rest.get(isOpen)); // We are open :D

// HAS method
console.log('Does the map have the key "categories"?', rest.has('categories')); // true

// DELETE method
rest.delete(2);

console.log('Does the map have the key "2"?', rest.has('2')); // false
console.log('Updated map:', rest);

// SIZE method
console.log('Size of the map:', rest.size); // 7

// CLEAR method
// rest.clear();
// console.log('Map after clearing:', rest); // Map(0) {}

//
// How to use an array as a key in a Map:
//

const arr = [1, 2];
rest.set(arr, 'Test');
console.log('Map with array as key:', rest);

console.log('Getting value with array as key:', rest.get([1, 2])); // undefined

// The above line returns undefined because the array [1, 2] is a different reference than the one used in the set method. To fix this, we need to store the array in a variable and use that variable as the key.

console.log('Getting value with array as key:', rest.get(arr)); // Test

//
// How to use a DOM element as a key in a Map:
//

rest.set(document.querySelector('h1'), 'Heading');
console.log('Map with DOM element as key:', rest);

console.log(
  'Getting value with DOM element as key:',
  rest.get(document.querySelector('h1')),
); // Heading

//
// Maps: Iteration
//

console.log(`----- Maps: Iteration -----`);

const question = new Map([
  ['question', 'What is the best programming language in the world?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'JavaScript'],
  ['correct', 3],
  [true, 'Correct 🎉'],
  [false, 'Try again!'],
]);

console.log('Question map:', question);

// Convert object to map

const hoursMap = new Map(Object.entries(openingHours));
console.log('Opening hours map:', hoursMap);

// Looping over a map

for (const [key, value] of question) {
  if (typeof key === 'number') console.log(`Answer ${key}: ${value}`);
}

// const answer = Number(prompt(question.get('question') + '\nYour answer:'));
const answer = 3;
console.log('Your answer:', answer);

console.log('Result:', question.get(question.get('correct') === answer));

// Convert map to array

console.log('Map to array:', [...question]);
// console.log('Map entries to array:', [...question.entries()]);

console.log('Map keys to array:', [...question.keys()]);
console.log('Map values to array:', [...question.values()]);
