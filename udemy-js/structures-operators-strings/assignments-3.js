// Assignments for the module "Data Structures, Modern Operators and Strings"

'use strict';

const books = [
  {
    title: 'Algorithms',
    author: ['Robert Sedgewick', 'Kevin Wayne'],
    publisher: 'Addison-Wesley Professional',
    publicationDate: '2011-03-24',
    edition: 4,
    keywords: [
      'computer science',
      'programming',
      'algorithms',
      'data structures',
      'java',
      'math',
      'software',
      'engineering',
    ],
    pages: 976,
    format: 'hardcover',
    ISBN: '9780321573513',
    language: 'English',
    programmingLanguage: 'Java',
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.41,
        ratingsCount: 1733,
        reviewsCount: 63,
        fiveStarRatingCount: 976,
        oneStarRatingCount: 13,
      },
    },
    highlighted: true,
  },
  {
    title: 'Structure and Interpretation of Computer Programs',
    author: [
      'Harold Abelson',
      'Gerald Jay Sussman',
      'Julie Sussman (Contributor)',
    ],
    publisher: 'The MIT Press',
    publicationDate: '2022-04-12',
    edition: 2,
    keywords: [
      'computer science',
      'programming',
      'javascript',
      'software',
      'engineering',
    ],
    pages: 640,
    format: 'paperback',
    ISBN: '9780262543231',
    language: 'English',
    programmingLanguage: 'JavaScript',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.36,
        ratingsCount: 14,
        reviewsCount: 3,
        fiveStarRatingCount: 8,
        oneStarRatingCount: 0,
      },
    },
    highlighted: true,
  },
  {
    title: "Computer Systems: A Programmer's Perspective",
    author: ['Randal E. Bryant', "David Richard O'Hallaron"],
    publisher: 'Prentice Hall',
    publicationDate: '2002-01-01',
    edition: 1,
    keywords: [
      'computer science',
      'computer systems',
      'programming',
      'software',
      'C',
      'engineering',
    ],
    pages: 978,
    format: 'hardcover',
    ISBN: '9780130340740',
    language: 'English',
    programmingLanguage: 'C',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 1010,
        reviewsCount: 57,
        fiveStarRatingCount: 638,
        oneStarRatingCount: 16,
      },
    },
    highlighted: true,
  },
  {
    title: 'Operating System Concepts',
    author: ['Abraham Silberschatz', 'Peter B. Galvin', 'Greg Gagne'],
    publisher: 'John Wiley & Sons',
    publicationDate: '2004-12-14',
    edition: 10,
    keywords: [
      'computer science',
      'operating systems',
      'programming',
      'software',
      'C',
      'Java',
      'engineering',
    ],
    pages: 921,
    format: 'hardcover',
    ISBN: '9780471694663',
    language: 'English',
    programmingLanguage: 'C, Java',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 3.9,
        ratingsCount: 2131,
        reviewsCount: 114,
        fiveStarRatingCount: 728,
        oneStarRatingCount: 65,
      },
    },
  },
  {
    title: 'Engineering Mathematics',
    author: ['K.A. Stroud', 'Dexter J. Booth'],
    publisher: 'Palgrave',
    publicationDate: '2007-01-01',
    edition: 14,
    keywords: ['mathematics', 'engineering'],
    pages: 1288,
    format: 'paperback',
    ISBN: '9781403942463',
    language: 'English',
    programmingLanguage: null,
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.35,
        ratingsCount: 370,
        reviewsCount: 18,
        fiveStarRatingCount: 211,
        oneStarRatingCount: 6,
      },
    },
    highlighted: true,
  },
  {
    title: 'The Personal MBA: Master the Art of Business',
    author: 'Josh Kaufman',
    publisher: 'Portfolio',
    publicationDate: '2010-12-30',
    keywords: ['business'],
    pages: 416,
    format: 'hardcover',
    ISBN: '9781591843528',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.11,
        ratingsCount: 40119,
        reviewsCount: 1351,
        fiveStarRatingCount: 18033,
        oneStarRatingCount: 1090,
      },
    },
  },
  {
    title: 'Crafting Interpreters',
    author: 'Robert Nystrom',
    publisher: 'Genever Benning',
    publicationDate: '2021-07-28',
    keywords: [
      'computer science',
      'compilers',
      'engineering',
      'interpreters',
      'software',
      'engineering',
    ],
    pages: 865,
    format: 'paperback',
    ISBN: '9780990582939',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.7,
        ratingsCount: 253,
        reviewsCount: 23,
        fiveStarRatingCount: 193,
        oneStarRatingCount: 0,
      },
    },
  },
  {
    title: 'Deep Work: Rules for Focused Success in a Distracted World',
    author: 'Cal Newport',
    publisher: 'Grand Central Publishing',
    publicationDate: '2016-01-05',
    edition: 1,
    keywords: ['work', 'focus', 'personal development', 'business'],
    pages: 296,
    format: 'hardcover',
    ISBN: '9781455586691',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.19,
        ratingsCount: 144584,
        reviewsCount: 11598,
        fiveStarRatingCount: 63405,
        oneStarRatingCount: 1808,
      },
    },
    highlighted: true,
  },
];

//
// Sets
//
console.log(`------ Sets -------`);

console.log(`--- Task 12.1 ---`);
// Below is the allKeywords variable, which stores an empty array.
// Loop over the books array, and fill the allKeywords array with the keywords coming from the keywords property of each book object.
// The allKeywords array should have just one level (no nested arrays).

// Use whatever loop and methods you want. You can also use the spread syntax. In the end, the allKeywords array should look more or less like this:
// ['computer science', 'programming', 'algorithms', 'data structures', ...].

const allKeywords = [];

for (const book of books) {
  allKeywords.push(...book.keywords);
}

console.log('All keywords: ', allKeywords);

console.log(`--- Task 12.2 ---`);
// The allKeyword array contains duplicates. Remove them by creating a Set out of that array. Assign the newly created set to the uniqueKeywords variable.

const uniqueKeywords = new Set(allKeywords);
console.log('Unique keywords: ', uniqueKeywords);

console.log(`--- Task 12.3 ---`);
// Add two more keywords to the uniqueKeywords set, for example, 'coding' and 'science'.
uniqueKeywords.add('coding');
uniqueKeywords.add('science');

console.log('Updated unique keywords: ', uniqueKeywords);

console.log(`--- Task 12.4 ---`);
// Delete 'business' from the uniqueKeywords set.

uniqueKeywords.delete('business');

console.log('Unique keywords after deleting "business": ', uniqueKeywords);

console.log(`--- Task 12.5 ---`);
// Create an array out of the uniqueKeywords set, and assign it to the uniqueKeywordsArr variable.

const uniqueKeywordsArr = [...uniqueKeywords];

console.log('Unique keywords array: ', uniqueKeywordsArr);

console.log(`--- Task 12.6 ---`);
// Delete all items from the uniqueKeywords set.

uniqueKeywords.clear();

console.log('Unique keywords after clearing: ', uniqueKeywords);

//
// Maps
//

console.log(`------- Maps: Fundamentals -------`);

console.log(`--- Task 13.1 ---`);
// Create a new book, but this time, as a Map. Assign it to the bookMap variable.

// Use this array as initial data:
// [['title', 'Clean Code'], ['author', 'Robert C. Martin']]

const bookMap = new Map([
  ['title', 'Clean Code'],
  ['author', 'Robert C. Martin'],
]);

console.log('Book Map: ', bookMap);

console.log(`--- Task 13.2 ---`);
// Set a new key in bookMap called pages, and assign it with a number 464.

bookMap.set('pages', 464);
console.log('Book Map after adding pages: ', bookMap);

console.log(`--- Task 13.3 ---`);
// Get the title and author values from bookMap, and log to the console a string formatted like that: "${title}" by ${author}.

console.log(`"${bookMap.get('title')}" by ${bookMap.get('author')}`);

console.log(`--- Task 13.4 ---`);
// Get the size of bookMap, and log it to the console.

console.log('Size of bookMap: ', bookMap.size);

console.log(`--- Task 13.5 ---`);
// Check if bookMap has the author key. and if so, log "The author of the book is known" to the console.

if (bookMap.has('author')) console.log('The author of the book is known');

//
// Map: Iteration
//

console.log(`------- Maps: Iteration -------`);

console.log(`--- Task 14.1 ---`);
// Convert the first book object from the books array into a Map, and assign it to a firstBookMap variable.

const firstBookMap = new Map(Object.entries(books[0]));
console.log('Map of the first book:', firstBookMap);

console.log(`--- Task 14.2 ---`);
// Use the for-of loop to iterate over firstBookMap, and log to the console keys that have numbers as values.

for (const [key, value] of firstBookMap) {
  if (typeof value === 'number') {
    console.log(`Key: ${key}, Value: ${value}`);
  }
}

//
// Working with Strings - Part 1
//

console.log(`------- Working with Strings - Part 1 -------`);

console.log(`--- Task 15.1 ---`);
// Take the ISBN property of the first book from the books array, and log to the console characters at index 6, 4, 9 and 8. Use bracket notation to access individual characters.

console.log('First book ISBN: ', books[0].ISBN);
console.log('Character at index 6: ', books[0].ISBN[6]);
console.log('Character at index 4: ', books[0].ISBN[4]);
console.log('Character at index 9: ', books[0].ISBN[9]);
console.log('Character at index 8: ', books[0].ISBN[8]);

console.log(`--- Task 15.2 ---`);
// Below is the quote variable that stores a string. Find the index of the word 'chess', and log it to the console.

const quote =
  'A computer once beat me at chess, but it was no match for me at kick boxing';
console.log('Quote: ', quote);

console.log('Index of "chess": ', quote.indexOf('chess'));

console.log(`--- Task 15.3 ---`);
// Extract the word "boxing" from the same quote string, and log it to the console.

console.log(quote.slice(-6));

console.log(`--- Task 15.4 ---`);
// Some authors are noted as "(Contributor)", for example "Julie Sussman (Contributor)".
// Create a function called isContributor that takes an author's name as an argument, and returns either true (if he's a contributor) of false (if he's not a contributor). The string "(Contributor)" is always the last part of the author's name string.

const isContributor = name => name.endsWith('(Contributor)');

// const isContributor = name => name.slice(-12, -1) === 'Contributor';

console.log(isContributor('Julie Sussman (Contributor)'));
console.log(isContributor('Robert Sedgewick'));

//
// Working with Strings - Part 2
//

console.log(`----- Working with Strings - Part 2 -----`);

console.log(`--- Task 16.1 ---`);
// Write a function called normalizeAuthorName that takes an author's name (string) as an argument,
// and returns the same string, but the first name and last name are capitalized, and the "(Contributor)" part is removed (if exists).

// You can be sure that the author's name always consists of two words separated by a space, and possibly ends with "(Contributor)". The string may also contain trailing spaces.

function normalizeAuthorName(name) {
  name = name.toLowerCase().replace('(contributor)', '').trim();

  const capitalize = word => word[0].toUpperCase() + word.slice(1);

  const [firstName, lastName] = name.split(' ');

  return capitalize(firstName) + ' ' + capitalize(lastName);
}

const testAuthorName = '  JuliE sussMan (Contributor)';
console.log('Original author name:   ', testAuthorName);

console.log('Normalized author name: ', normalizeAuthorName(testAuthorName));

// Alternative implementation
//
// const normalizeAuthorName = name =>
//   name
//     .toLowerCase()
//     .replace('(contributor)', '')
//     .trim()
//     .split(' ')
//     .map(word => word[0].toUpperCase() + word.slice(1))
//     .join(' ');

console.log('--- Task 16.2 ---');
// Take the title of the second book (books[1]) from the books array,
// and replace the word "Programs" with "Software". Assign the new string to the newBookTitle variable.

const newBookTitle = books[1].title.replace('Programs', 'Software');
console.log('Original book title: ', books[1].title);
console.log('New book title: ', newBookTitle);

console.log(`--- Task 16.3 ---`);
// Write a function called logBookTheme that takes book's title (string), and logs to the console:

// "This book is about computers" if the title starts with the word "computer",

// "This book is about algorithms and data structures" if the title includes both the "algorithms" and "structures" words,

// and, "This book is about some systems, but definitely not about operating systems" if the title ends with the word "system" or "systems", but doesn't include the word "operating".

// The title may contain both small and capital letters.

function logBookTheme(title) {
  const normalizedTitle = title.toLowerCase().trim();
  const preStr = `${title}: This book is about `;

  if (normalizedTitle.startsWith('computer')) {
    console.log(preStr + 'computers');
  } else if (
    normalizedTitle.includes('algorithms') &&
    normalizedTitle.includes('structures')
  ) {
    console.log(preStr + 'algorithms and data structures');
  } else if (
    (normalizedTitle.endsWith('system') ||
      normalizedTitle.endsWith('systems')) &&
    !normalizedTitle.includes('operating')
  ) {
    console.log(
      preStr + 'some systems, but definitely not about operating systems',
    );
  }
  // else {
  //   console.log(preStr + 'an unknown theme');
  // }
}

for (const { title } of books) {
  logBookTheme(title);
}

// Additional test cases
logBookTheme('Computer Science. An Overview');
logBookTheme('Algorithms and Data Structures');
logBookTheme('Operating System Concepts');
logBookTheme('Nowadays Systems');

//
// Working with Strings - Part 3
//

console.log(`----- Working with Strings - Part 3 -----`);

console.log(`--- Task 17.1 ---`);
// Below is the bookCategories variable that stores a string of categories. Each category is separated with a semicolon, for example, in a string "science;computing", 'science' and 'computing' are separate categories.

// Write a function called logBookCategories that takes a string of categories separated with semicolons, and logs each category to the console (as separate strings).

const bookCategories =
  'science;computing;computer science;algorithms;business;operating systems;networking;electronics';

function logBookCategories(str) {
  const categories = str.trim().split(';');

  for (const category of categories) {
    console.log(category);
  }
}

logBookCategories(bookCategories);

console.log(`--- Task 17.2 ---`);
// Now, the opposite. Each book from the books array has the keywords property.

// Write a function called getKeywordsAsString that takes the books array as an argument,
// collects keywords from each book, removes duplicates, and then joins them to create a single string where keywords are separated by a semicolon.

function getKeywordsAsString(books) {
  const allKeywords = [];
  for (const book of books) {
    allKeywords.push(...book.keywords);
  }

  return [...new Set(allKeywords)].join(';');
}

console.log(getKeywordsAsString(books));

console.log(`--- Task 17.3 ---`);
// Below is the bookChapters array that contains inner arrays. Each inner array consists of a chapter's title, and the number of a page,
// for example, in ['The Basics', 14], 'The Basics' is the chapter's title, and 14 is the number of a page.

// Write a function called logBookChapters that takes an array of arrays (like bookChapters) as an argument, and logs each chapter's name to the console together with the page number. The page number should be separated from the chapter's name with underscores (take a look at the example below).

// Use the padEnd method.

const bookChapters = [
  ['The Basics', 14],
  ['Sorting', 254],
  ['Searching', 372],
  ['Graphs', 526],
  ['Strings', 706],
];

function logBookChapters(chapters) {
  for (const [chapter, pages] of chapters) {
    console.log(chapter.padEnd(35, '_') + ' ' + pages);
  }
}

logBookChapters(bookChapters);
