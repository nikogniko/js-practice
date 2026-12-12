// 9 - Data Structures, Modern Operators and Strings

// Iterables: arrays, strings, maps, sets. NOT objects!

// Plan (Part-2):

// Short Circuiting (&& and ||)
// The Nullish Coalescing Operator (??)
// Logical Assignment Operators
// Challenge 9.1 - Coding Challenge #1
// Looping Arrays: The for-of Loop
// Enhanced Object Literals
// Optional Chaining (?.)
// Looping Objects: Object Keys, Values, and Entries
// Challenge 9.2 - Coding Challenge #2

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
//
// Nullish Coalescing Operator (??)
//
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

//
/////////////////////////////////////////////////

console.log(`----- Challenge 9.1 -----`);

// Codding Challenge #1

/* We are building a football betting app (soccer for my American friends 😅)!

Suppose we get data from a web service about a certain game (below). In this challenge we're gonna work with that data. So here are your tasks:

1. Create one player array for each team (variables 'players1' and 'players2')
2. The first player in any player array is the goalkeeper and the others are field players. For Bayern Munich (team 1) create one variable ('gk') with the goalkeeper's name, and one array ('fieldPlayers') with all the remaining 10 field players
3. Create an array 'allPlayers' containing all players of both teams (22 players)
4. During the game, Bayern Munich (team 1) used 3 substitute players. So create a new array ('players1Final') containing all the original team1 players plus 'Thiago', 'Coutinho' and 'Perisic'
5. Based on the game.odds object, create one variable for each odd (called 'team1', 'draw' and 'team2')
6. Write a function ('printGoals') that receives an arbitrary number of player names (not an array) and prints each of them to the console, along with the number of goals that were scored in total (number of player names passed in)
7. The team with the lower odd is more likely to win. Print to the console which team is more likely to win, without using an if/else statement or the ternary operator.

Test data for 6.: First, use players 'Davies', 'Muller', 'Lewandowski' and 'Kimmich'. Then, call the function again with players from game.scored

*/

const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

// 1
const [players1, players2] = game.players;
console.log('Players 1:', players1);
console.log('Players 2:', players2);

// 2
const [gk, ...fieldPlayers] = players1;
console.log('Goalkeeper of team 1:', gk);
console.log('Field Players of team 1:', fieldPlayers);

// 3
const allPlayers = [...players1, ...players2];
console.log('Players from both teams:', allPlayers);

// 4
const players1Final = [...players1, 'Thiago', 'Coutinho', 'Perisic'];
console.log('Players from team 1 + substitutes (final):', players1Final);

// 5
// const {
//   odds: { team1, x: draw, team2 },
// } = game; // another way to destructure nested objects

const { team1, x: draw, team2 } = game.odds;
console.log('Team 1 odds:', team1);
console.log('Draw odds:', draw);
console.log('Team 2 odds:', team2);

// 6

// Simpler solution is commented

function printGoals(...players) {
  console.log('Players:', players);

  if (players.length === 0) {
    console.log('No goals were scored.');
    return;
  }

  const goalWord = players.length === 1 ? 'goal' : 'goals';
  // let result = '';

  // for (let i = 0; i < players.length; i++) {
  //   if (players.length - i === 2) {
  //     result += players[i] + ' and ';
  //     continue;
  //   }
  //   if (players.length - i === 1) {
  //     result += players[i];
  //     continue;
  //   }

  //   result += players[i] + ', ';
  // }

  // result += ` in total scored ${players.length} ${goalWord}.`;
  // console.log(result);

  const names =
    players.length > 1
      ? `${players.slice(0, -1).join(', ')} and ${players.at(-1)}`
      : players[0];

  console.log(`${names} in total scored ${players.length} ${goalWord}.`);
}

printGoals();
printGoals('Davies');
printGoals('Davies', 'Muller');
printGoals('Davies', 'Muller', 'Lewandowski', 'Kimmich', 'Goretzka');
printGoals(...game.scored);

// 7
const message =
  (team1 < team2 && 'Team 1 is more likely to win') ||
  (team2 < team1 && 'Team 2 is more likely to win') ||
  'Both teams are equally likely to win';

console.log('Team 1 odds:', team1);
console.log('Team 2 odds:', team2);
console.log(message);

//
//
// Looping Arrays: The for-of Loop
//
//

// it also has coninue and break statements

console.log(`----- Looping Arrays: The for-of Loop -----`);

const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];

for (const item of menu) {
  console.log(item);
}

// returns an iterator object, an array of arrays
// console.log([...menu.entries()]);

// Array.entries() returns for each value [index, value] pair

for (const item of menu.entries()) {
  console.log(item);
}

// Destructuring the [index, value] pair

for (const [i, el] of menu.entries()) {
  console.log(`${i + 1}: ${el}`);
}

//
// Enhanced Object Literals
//

console.log(`----- Enhanced Object Literals -----`);

// Enhanced object literals allow us to define objects in a more concise way, especially when we have variables with the same name as the property we want to create.

// We can also define methods in a more concise way, without the function keyword.

// All changes have been made in the restaurant object at the top of the file.

console.log(openingHours);

console.log(restaurant);

//
//
// Optional Chaining (?.)
//
//

// if a certain property does not exist, it will return undefined instead of throwing an error. This is useful when we want to access nested properties of an object, but we are not sure if the property exists.

console.log(`----- Optional Chaining (?.) -----`);

// Without optional chaining
//console.log(restaurant.openingHours.mon.open); // throws an error because mon does not exist and it Cannot read properties of undefined

// WITH optional chaining
console.log('Friday opening hours:', restaurant.openingHours.fri?.open); // 11
console.log('Monday opening hours:', restaurant.openingHours?.mon?.open); // undefined

// Example
// Optional chaining + nullish coalescing operator (??)
const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

for (const day of days) {
  const open = restaurant.openingHours[day]?.open ?? 'closed';
  const addInfo = open === 'closed' ? 'are closed' : `open at ${open}`;
  console.log(`On ${day}, we ${addInfo}`);
}

// Methods
console.log(restaurant.order?.(0, 1) ?? 'Method does not exist'); // returns the order
console.log(restaurant.orderRisotto?.(0, 1) ?? 'Method does not exist'); // returns 'Method does not exist'

// Arrays
const users = [
  { name: 'Jonas', email: 'jonas@example.com' },
  { name: 'Martha', email: 'martha@example.com' },
];

console.log(users[0]?.name ?? 'User array empty'); // Jonas
console.log(users[2]?.name ?? 'User array empty'); // User array empty

//
//
// Looping objects: Object Keys, Values, and Entries
//
//

// We can't loop over objects directly, but we can use Object.keys(), Object.values(), and Object.entries() to loop over the keys, values, and entries of an object.

console.log(`----- Looping objects: Object Keys, Values, and Entries -----`);

// Object.keys() returns an array of the object's own enumerable property names (keys)
console.log('Object keys:', Object.keys(restaurant));

// Object.values() returns an array of the object's own enumerable property values
console.log('Object values:', Object.values(restaurant));

// Object.entries() returns an array of the object's own enumerable property [key, value] pairs
console.log('Object entries:', Object.entries(restaurant));

console.log(`-------------`);

// Property NAMES
//

const properties = Object.keys(openingHours);
console.log('Properties:', properties);

let openStr = `We are open on ${properties.length} days: `;

for (const day of properties) {
  openStr += `${day}, `;
}

console.log(openStr);

// Property VALUES
//

const values = Object.values(openingHours);
console.log('Values:', values);

// Property ENTRIES

// Entire object
const entries = Object.entries(openingHours);
console.log('Entries:', entries);

// [key, value] pair
for (const [key, { open, close }] of entries) {
  console.log(`On ${key}, we are open from ${open} to ${close}`);
}

// for (const day of Object.keys(openingHours)) {
//   const open = openingHours[day].open;
//   const close = openingHours[day].close;
//   console.log(`On ${day}, we are open from ${open} to ${close}`);
// }

///////////////////////////////////////////////
//
// Coding Challenge #2
//
//

/* Let's continue with our football betting app!

1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
3. Print the 3 odds to the console, but in a nice formatted way, exactly like this:
      Odds of victory Bayern Munich: 1.33
      Odds of draw: 3.25
      Odds of victory Borrussia Dortmund: 6.5
Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

Bonus: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
      {
        Gnarby: 1,
        Hummels: 1,
        Lewandowski: 2
      }
*/

console.log(`----- Challenge 9.2 -----`);
// 1
for (const [index, value] of game.scored.entries()) {
  console.log(`Goal ${index + 1}: ${value}`);
}

console.log('--------------------');

// 2
const odds = Object.values(game.odds);
let average = 0;

for (const odd of odds) average += odd;

average /= odds.length;

console.log(`Average odd: ${average}`);

console.log('--------------------');

// 3

// for (const key of Object.keys(game.odds)) {
//   const str = game[key] ? `victory of ${game[key]}` : 'draw';
//   console.log(`Odds of ${str}: ${game.odds[key]}`);
// }

for (const [key, odd] of Object.entries(game.odds)) {
  const str = game[key] ? `victory of ${game[key]}` : 'draw';
  console.log(`Odds of ${str}: ${odd}`);
}

console.log('-----------------------');

// Bonus
// Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
// {
//   Gnarby: 1,
//   Hummels: 1,
//   Lewandowski: 2
// }

const scorers = {};

for (const player of game.scored) {
  scorers[player] ? scorers[player]++ : (scorers[player] = 1);
}

console.log(scorers);
