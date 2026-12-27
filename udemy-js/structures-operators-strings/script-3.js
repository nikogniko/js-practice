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

//
//
// Summary: Which data structure to use?
//
//

// Sourses of data:
// 1. from the program itself,
// 2. from the UI,
// 3. from external sources (API, file, database)

// We should use an ARRAY when we need to
// - store ordered data (e.g. list of items)
// - access elements by index.
// - these values might contain duplicates.
// - when we need to manipulate data (add, remove, copy, etc.)

// SETS
// Use when:
// - we need to store unique values of any type (primitive or object references).
// - we need to remove duplicates from an array.
// - we need to perform operations like union, intersection, difference, symmetric difference, and disjoint.
// + when high performance is needed for large data sets (e.g. searching for an element).

///////////////

// OBJECTS

// Use when:
// - we need to include functions (methods).
// - when working with JSON data from an API.

// more traditional way of storing data, but not as flexible as Maps.
// + easy to write and accsess properties with . and [].
// + this keyword is available in methods.

// MAPS

// Use when:
// - we siply need to map key to values.
// - we need keys that are not strings (e.g. objects, arrays, functions).

// + better performance than objects
// + keys can have any type
// + easy to iterate
// + easy to compute size

////////////////////////////////////////////////////
//
// Coding Challenge #3
//

/*
Let's continue with our football betting app! This time, we have a map called gameEvents (see below) with a log of the events that happened during the game. The values are the events themselves, and the keys are the minutes in which each event happened (a football game has 90 minutes plus some extra time).

1. Create an array 'events' of the different game events that happened (no duplicates)
2. After the game has finished, is was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.
3. Compute and log the following string to the console: "An event happened, on average, every 9 minutes" (keep in mind that a game has 90 minutes)
4. Loop over the events and log them to the console, marking whether it's in the first half or second half (after 45 min) of the game, like this:
      [FIRST HALF] 17: ⚽️ GOAL
*/

console.log('----- Coding Challenge #3 -----');

const gameEvents = new Map([
  [17, '⚽️ GOAL'],
  [36, '🔁 Substitution'],
  [47, '⚽️ GOAL'],
  [61, '🔁 Substitution'],
  [64, '🟡 Yellow Card'],
  [69, '🔴 Red Card'],
  [70, '🔁 Substitution'],
  [72, '🔁 Substitution'],
  [76, '⚽️ GOAL'],
  [80, '⚽️ GOAL'],
  [92, '🟡 Yellow Card'],
]);

// 1
console.log('-1-');

const events = [...new Set(gameEvents.values())];
console.log('Events (no duplicates):', events);

// 2
console.log('-2-');

gameEvents.delete(64);
console.log('Deleting yellow card event at minute 64:', gameEvents);

// 3
console.log('-3-');

// Bonus: Use the actual game time (92 minutes) instead of 90 if the last event is after the 90th minute.

const lastEventMinute = [...gameEvents.keys()].pop();
const gameDuration = lastEventMinute > 90 ? lastEventMinute : 90;

console.log(
  `An event happened, on average, every ${Math.round(gameDuration / gameEvents.size)} minutes`,
);

// 4
console.log('-4-');

for (const [key, value] of gameEvents) {
  console.log(`[${key <= 45 ? 'FIRST' : 'SECOND'} HALF] ${key}: ${value}`);
}

/////////////////

//
//
// Working with Strings - Part 1
//
//

// Strings are primitive values, but they have methods and properties because JavaScript automatically converts them to String objects when we try to access a property or method on them.

// All string return a string primitive, so we can chain string methods together.

console.log(`----- Working with Strings - Part 1 -----`);

// String primitives vs String objects

console.log(new String('jonas')); // String {"jonas"}
console.log(typeof new String('jonas')); // object
console.log(typeof new String('jonas').slice(-1)); // string
console.log(typeof 'jonas'); // string

/////

const airline = 'TAP Air Portugal';
const plane = 'A320';

// Indexing
console.log(plane[0]); // A
console.log(plane[1]); // 3
console.log(plane[2]); // 2

console.log('B737'[0]); // B

// Length property
console.log(airline.length); // 16
console.log('B737'.length); // 4

// String methods
console.log(airline.indexOf('r')); // 6
console.log(airline.lastIndexOf('r')); // 10
console.log(airline.indexOf('Portugal')); // 8

// Slice method - always returns a new string, does not mutate the original string

console.log(airline.slice(4)); // Air Portugal
console.log(airline.slice(8)); // Portugal

// last value is not included in the slice
console.log(airline.slice(4, 7)); // Air

console.log(airline.slice(0, airline.indexOf(' '))); // TAP
console.log(airline.slice(airline.lastIndexOf(' ') + 1)); // Portugal

// we can also use negative indexes in the slice method, which counts from the end of the string

console.log(airline.slice(-2)); // al
console.log(airline.slice(1, -1)); // AP Air Portuga

const checkMiddleSeat = function (seat) {
  // B and E are middle seats
  const s = seat.slice(-1);
  if (s === 'B' || s === 'E') {
    console.log('This is a middle seat.');
  } else {
    console.log('This is not a middle seat.');
  }
};

checkMiddleSeat('11B'); // B
checkMiddleSeat('23C'); // C
checkMiddleSeat('3E'); // E

//
// Working with Strings - Part 2
//
//
// toLowerCase(), toUpperCase(), trim()
// replace() and replaceAll()
// includes(), startsWith(), endsWith()

console.log(`----- Working with Strings - Part 2 -----`);

// const airline = 'TAP Air Portugal';

console.log(airline.toLowerCase()); // tap air portugal
console.log(airline.toUpperCase()); // TAP AIR PORTUGAL

// Fix capitalization in name
//
// toLowerCase(), toUpperCase(), trim()

const passenger = 'jOnAs'; // Jonas
const passengerLower = passenger.toLowerCase();
const passengerCorrect =
  passengerLower[0].toUpperCase() + passengerLower.slice(1);
console.log('Fix capitalization:', passengerCorrect); // Jonas

console.log('----');

// Comparing emails
const email = 'hello@outlook.com';
const loginEmail = '   Hello@Outlook.com \n';
console.log('Email:', email);
console.log('Login Email:', loginEmail);

// const lowerEmail = loginEmail.toLowerCase();
// const trimmedEmail = lowerEmail.trim();

const normalizedEmail = loginEmail.toLowerCase().trim();

console.log('Normalized Email:', normalizedEmail);

console.log('Are they the same?', email === normalizedEmail); // true

console.log('----');

// replace () method - replaces the first occurrence of a string with another string

// replaceAll() method - replaces all occurrences of a string with another string

const priceGB = '288,97£';
console.log('Price in GB:', priceGB); // 288,97£

const priceUS = priceGB.replace('£', '$').replace(',', '.');
console.log('Price in US:', priceUS); // 288.97$

console.log('----');

const announcement =
  'All passengers come to boarding door 23. Boarding door 23!';

console.log('Announcement:', announcement.replace('door', 'gate')); // All passengers come to boarding gate 23. Boarding door 23!

console.log(
  'Announcement (replaceAll):',
  announcement.replaceAll('door', 'gate'),
); // All passengers come to boarding gate 23. Boarding gate 23!

// Using regular expressions with the global flag to replace all occurrences of a string
console.log(announcement.replace(/door/g, 'gate'));

console.log('----');

// Booleans
//
// incudes(), startWith(), endsWith() methods - return true or false

const plane2 = 'AirbusA320neo';

console.log(plane2.includes('A320')); // true
console.log(plane2.includes('Boeing')); // false
console.log(plane2.startsWith('Ai')); // true
console.log(plane2.startsWith('AirB')); // false

if (plane2.startsWith('Airbus') && plane2.endsWith('neo')) {
  console.log('Part of the new Airbus family');
}

console.log('----');

//
// Practice exercise

const checkBaggage = function (items) {
  const baggage = items.toLowerCase();
  if (baggage.includes('knife') || baggage.includes('gun')) {
    console.log(items, '- You are NOT allowed on board');
  } else {
    console.log(items, '- Welcome on board');
  }
};

checkBaggage('I have a laptop, some food and a pocket knife'); // You are NOT allowed on board
checkBaggage('Socks and camera'); // You are allowed on board
checkBaggage('Got some snacks and a gun for protection'); // You are NOT allowed on board

//
// Working with Strings - Part 3
//
//

// split() and join()

console.log(`----- Working with Strings - Part 3 -----`);

console.log('--> Splitting and joining strings');
// split() method - splits a string into an array of substrings based on a specified separator

console.log('a+very+nice+string'.split('+')); // [ 'a', 'very', 'nice', 'string' ]

console.log('Jonas Schmedtmann'.split(' ')); // [ 'Jonas', 'Schmedtmann' ]

const [firstName, lastName] = 'Jonas Schmedtmann'.split(' ');
console.log('First name:', firstName);
console.log('Last name:', lastName);

// join() method - joins an array of strings into a single string, with a specified separator

const newFullName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');
console.log('New full name:', newFullName);

const capitalizedName = function (name) {
  const names = name.split(' ');
  const namesUpper = [];

  for (const n of names) {
    // Capitalize the first letter of each name and join them back together

    // First way
    // namesUpper.push(n[0].toUpperCase() + n.slice(1));

    namesUpper.push(n.replace(n[0], n[0].toUpperCase()));
  }
  console.log(namesUpper.join(' '));
};

capitalizedName('jessica ann smith davis');
capitalizedName('jonas schmedtmann');

// Padding
// padStart() and padEnd() methods - add padding to the start or end of a string, respectively up to a specified length

console.log('---> Adding padding to a string:');

const message = 'Go to gate 23!';
console.log(message.padStart(25, '+').padEnd(30, '+')); // +++++++++++++Go to gate 23!+++++
console.log('Jonas'.padStart(25, '+').padEnd(30, '+')); // ++++++++++++++++++++++Jonas

// Real world example
console.log('---> Masking credit card numbers:');

const maskCreditCard = function (number) {
  const str = number + ''; // convert number to string
  const last = str.slice(-4); // get last 4 digits
  return last.padStart(str.length, '*'); // pad the start of the string with '*' up to the length of the original string
};

console.log(maskCreditCard(65479485)); // *****9485
console.log(maskCreditCard(1234567890123456)); // ************3456
console.log(maskCreditCard('98765432109876367383877564554')); // ***************4554

// Repeat
console.log('---> Repeating a string:');

const message2 = 'Bad weather... All departures delayed... ';
console.log(message2.repeat(5));

const planesInLine = function (n) {
  console.log(`There are ${n} planes in line ${'✈️'.repeat(n)}`);
};

planesInLine(5);
planesInLine(3);
planesInLine(12);

/////////////////////////////////////////////////
//
// Challenge #4
//

/*
Write a program that receives a list of variable names 
written in underscore_case and convert them to camelCase.

This input will come from a textarea inserted into the DOM (see code below), and conversion will happen when the button is pressed.

THIS TESR DATA (pasted to textarea, including spaces):
underscore_case
first_name
Some_Variable 
  calculate_AGE
delayed_departure

SHOULD PRODUCE THIS OUTPUT (5 separate console.log outputs):
underscoreCase      ✅
firstName           ✅✅
someVariable        ✅✅✅
calculateAge        ✅✅✅✅
delayedDeparture    ✅✅✅✅✅

HINT 1: Remember which character defines a new line in the textarea 😉
HINT 2: The solution only needs to work for a variable made out of 2 words, like a_b
HINT 3: Start without worrying about the ✅. Tackle that only after you have the variable name conversion working 😉
Hint 4: This challenge is difficult on purpose, so start watching the solution in case you're stuck. Then pause and continue!

Afterwards, test with your own test data!

*/

console.log(`----- Challenge #4 -----`);

const textarea = document.createElement('textarea');
const button = document.createElement('button');
button.textContent = 'Convert';
button.style.width = '80px';
document.body.append(textarea, button);

button.addEventListener('click', () => {
  underscoreToCamelCase(textarea.value);
});

function underscoreToCamelCase(list) {
  const trimmedList = list.trim();
  if (!trimmedList) return; // trimmedList.length === 0

  const camelCaseArr = [];
  let maxLength = 0;

  for (const line of trimmedList.split('\n')) {
    const cleanedLine = line.trim().toLowerCase();

    if (!cleanedLine || !cleanedLine.includes('_')) continue;

    const [firstStr, secondStr] = cleanedLine.split('_');

    if (!firstStr || !secondStr) continue;

    const resultStr =
      firstStr + secondStr[0].toUpperCase() + secondStr.slice(1);

    maxLength = Math.max(maxLength, resultStr.length);

    camelCaseArr.push(resultStr);
  }

  for (const [i, word] of camelCaseArr.entries()) {
    console.log(word.padEnd(maxLength + 4) + '✅'.repeat(i + 1));
  }
}

//
//
// String Methods Practice
//
//

console.log(`----- String Methods Practice -----`);

const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// 🔴 Delayed Departure from FAO to TXL (11h25)
//              Arrival from BRU to FAO (11h45)
//   🔴 Delayed Arrival from HEL to FAO (12h05)
//            Departure from FAO to LIS (12h30)

console.log(flights.split('+'));

const getCode = str => str.slice(0, 3).toUpperCase();

for (const flight of flights.split('+')) {
  const [type, from, to, time] = flight.split(';');

  const output =
    `${type.includes('Delayed') ? '🔴 ' : ''}${type.replaceAll('_', ' ').trim()} from ${getCode(from)} to ${getCode(to)} (${time.replaceAll(
      ':',
      'h',
    )})`.padStart(50);
  console.log(output);
}
