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
// Destructuring Arrays
//

console.log(`----- Destructuring Arrays -----`);

console.log(`--- Task 1.1 ---`);

// Destructure the books array into two variables called firstBook and secondBook.
const [firstBook, secondBook] = books;
console.log(firstBook, secondBook);

console.log(`--- Task 1.2 ---`);

// Destructure the books array into a variable called thirdBook.
// You must skip the first two books.
const [, , thirdBook] = books;
console.log(thirdBook);

console.log(`--- Task 1.3 ---`);
// Below is the nested ratings array that contains two other arrays.
// Destructure the nested ratings arrays into two variables called rating and ratingsCount.
// In the result of your destructuring, the ratings variable should store a number 4.19,
// and the ratingsCount variable should store a number 144584.

const ratings = [
  ['rating', 4.19],
  ['ratingsCount', 144584],
];
const [[, rating], [, ratingsCount]] = ratings;
console.log('Rating: ' + rating, ', Ratings Count: ' + ratingsCount); // 4.19 144584

console.log(`--- Task 1.4 ---`);
// Below is the ratingStars array.
// Destructure it into three variables called fiveStarRatings, oneStarRatings and threeStarRatings.
// Assign the threeStarRatings variable with a default value of 0.

const ratingStars = [63405, 1808];
const [fiveStarRatings, oneStarRatings, threeStarRatings = 0] = ratingStars;

console.log(
  `Five Star Ratings: ${fiveStarRatings}, One Star Ratings: ${oneStarRatings}, Three Star Ratings: ${threeStarRatings}`,
); // 63405 1808 0

//
// Destructuring Objects
//

console.log(`----- Destructuring Objects -----`);

console.log(`--- Task 2.1 ---`);
// Destructure the first book object from the books array
// into variables called title, author and ISBN.

const { title, author, ISBN } = books[0];

console.log(`Title: ${title}, Author: ${author}, ISBN: ${ISBN}`);

console.log(`--- Task 2.2 ---`);
// Each book object has the keywords property.
// Destructure the first book object from the books array into a variable called tags.
// The tags variable should be assigned with the value of the keywords property.

const { keywords: tags } = books[0];

console.log(tags);

console.log(`--- Task 2.3 ---`);
// The seventh book from the books array is missing the programmingLanguage property.
// Destructure the seventh book object (books[6]) into variables called language and programmingLanguage. Assign the programmingLanguage variable with a default value of 'unknown'.

const { language, programmingLanguage = ['unknown'] } = books[6];

console.log(
  `Language: ${language}, Programming Language: ${programmingLanguage}`,
);

console.log(`--- Task 2.4 ---`);
// Below are two variables called bookTitle and bookAuthor.
// Reassign them with the values of the title and author properties of the first book object from the books array.

let bookTitle = 'unknown';
let bookAuthor = 'unknown';

({ title: bookTitle, author: bookAuthor } = books[0]);

console.log('Book Title:', bookTitle, ', Book Author:', bookAuthor);

console.log(`--- Task 2.5 ---`);

// Each book object has a deeply nested rating property.

// Destructure the first book object from the books array into a variable called bookRating.
// In the result of your destructuring, the bookRating variable should be assigned with the value of the
// book[0].thirdParty.goodreads.rating property.

// Please do most of the work on the left side of the assignment operator: const ... = books[0];

const {
  thirdParty: {
    goodreads: { rating: bookRating },
  },
} = books[0];

console.log('Book Rating:', bookRating); // 4.41

console.log(`--- Task 2.6 ---`);
// Write a function called printBookInfo that has three parameters called title, author and year.
// This function should work for a single object passed as an argument, and it should log to the console information about the book in this format:
// "${title} by ${author}, ${year}".

// If year is undefined (was not passed), it should be assigned with a default value of 'year unknown'.

function printBookInfo({ title, author, year = 'year unknown' }) {
  console.log(`${title} by ${author}, ${year}`);
}

printBookInfo({
  title: 'Algorithms',
  author: 'Robert Sedgewick',
  year: '2011',
});

printBookInfo({ title: 'Algorithms', author: 'Robert Sedgewick' });

//
// Spread Operator
//

console.log(`----- Spread Operator -----`);

console.log(`--- Task 3.1 ---`);
// Each book object has the author property, which stores an array of strings (author names) if there are multiple authors, or a single string (author name) if there is just one author.

// Declare an array called bookAuthors, and fill it with authors of the first two books from the books array. The bookAuthors array should have just one level (no nested arrays).

const bookAuthors = [...books[0].author, ...books[1].author];

console.log(`Book Authors:`, bookAuthors);

console.log(`--- Task 3.2 ---`);
// Write a function called spellWord that accepts a single string as an argument.
// This function should log to the console each letter of the argument separated by a space.

function spellWord(word) {
  console.log(...word);
}

spellWord('JavaScript'); // J a v a S c r i p t

//
// Rest Pattern and Parameters
//

console.log(`----- Rest Pattern and Parameters -----`);

console.log(`--- Task 4.1 ---`);
// Destructure the keywords property (array) of the first book from the books array into variables called mainKeyword and rest.
// The first keyword should be assigned to mainKeyword, and the rest of the keywords should be assigned to the rest variable (it should be an array).

const [mainKeyword, ...rest] = books[0].keywords;

console.log('Main Keyword:', mainKeyword, ', Rest of Keywords:', rest);

console.log(`--- Task 4.2 ---`);
// Destructure the second book from the books array into a variable called bookPublisher.
// The bookPublisher variable should be assigned with the value of the publisher property of the book object.
// Assign the rest of the properties to the restOfTheBook variable.

const { publisher: bookPublisher, ...restOfTheBook } = books[1];

console.log(
  'Book Publisher:',
  bookPublisher,
  ', Rest of the Book:',
  restOfTheBook,
);

console.log(`--- Task 4.3 ---`);
// Write a function called printBookAuthorsCount that has two parameters called title and authors.
// The authors parameter should accept any number of arguments.
// This function should log to the console a string formatted like that: "The book "${title}" has ${authors.length} authors".

function printBookAuthorsCount(title, ...authors) {
  console.log(`The book "${title}" has ${authors.length} authors`);
}

printBookAuthorsCount('Algorithms', 'Robert Sedgewick', 'Kevin Wayne');

console.log(`----- Short Circuiting (&& and ||) -----`);

console.log(`--- Task 5.1 ---`);
// Some of the book objects have the programmingLanguage property, which specifies what programming language is used in the book

//Write a function called hasExamplesInJava that takes a book object from the books array as an argument. This function should return true if the book uses Java, or a string 'no data available' if it uses other language or no programming language at all.

//Use short-circuiting.
function hasExamplesInJava(book) {
  return book.programmingLanguage.includes('Java') || 'no data available';
}
function hasExamplesInJava(book) {
  // Example with regular expression

  //return /\bJava\b/.test(book.programmingLanguage ?? '') || 'no data available';

  return (
    book.programmingLanguage
      ?.split(',')
      .map(lang => lang.trim())
      .includes('Java') || 'no data available'
  );
}

console.log(hasExamplesInJava(books[0]));
console.log(hasExamplesInJava(books[1]));
console.log(hasExamplesInJava(books[2]));
console.log(hasExamplesInJava(books[3]));

console.log(`--- Task 5.2 ---`);
// Some of the book objects have the onlineContent property, which is either true or false.
// Loop over the books array, and for the books that provide online content, log to the console a string in this format: "${title}" provides online content. Use short-circuiting.

for (const book of books) {
  book.onlineContent && console.log(`"${book.title}" provides online content`);
}

console.log(`----- Nullish Coalescing Operator (??) -----`);

console.log(`--- Task 6.1 ---`);
// There are objects in the books array that don't have the onlineContent property at all. Loop over the books array, and log a string to the console in this format: "${title}" provides no data about its online content.

for (const book of books) {
  book.onlineContent ??
    console.log(`"${book.title}" provides no data about its online content`);
}

console.log(`----- Logical Assignment Operators -----`);

console.log(`--- Task 7.1 ---`);
// Some of the book objects from the books array are missing the edition property. Loop over the books array, and assign this property with a number 1 (if it doesn't already exist). Use logical assignment operators.

function printEditionProperty() {
  for (let i = 0; i < books.length; i++) {
    console.log(`book ${i + 1} edition: ${books[i].edition}`);
  }
  console.log(`------------------------`);
}

printEditionProperty();

for (const book of books) {
  book.edition ??= 1;
}

printEditionProperty();

console.log(`--- Task 7.2 ---`);
// Some of the book objects from the books array have the highlighted property, which by default is set to true.
// Iterate over the books array, and if the  property is less than 4.2, reassign it with false.

//Use the &&= operator (tip: you may also need the ! operator)

function printHighlightedPropertyAndRating() {
  for (let i = 0; i < books.length; i++) {
    console.log(
      `book ${i + 1} highlighted: ${books[i].highlighted}, rating: ${books[i].thirdParty.goodreads.rating}`,
    );
  }
  console.log(`------------------------`);
}

printHighlightedPropertyAndRating();

for (let i = 0; i < books.length; i++) {
  books[i].highlighted &&= !(books[i].thirdParty.goodreads.rating < 4.2);
}

printHighlightedPropertyAndRating();

console.log(`----- Looping Arrays: The for-of Loop -----`);

console.log(`--- Task 8.1 ---`);
// Use the for-of loop to loop over the books array and sum the pages of all books.
// Use the pageSum variable below, and the pages property of the book objects.

let pageSum = 0;
for (const { pages } of books) {
  // console.log(pages);
  pageSum += pages;
}

console.log('Sum of all pages: ', pageSum);

console.log(`--- Task 8.2 ---`);
// Below is the allAuthors variable which stores an empty array.
// Use the for-of loop to fill allAuthors with the authors of each book from the books array.

// Remember that each book object has the author property, which can be a string (if there is only a single author) or an array (if there are multiple authors). You may need to use the typeof operator. You can also use multiple loops if needed. The allAuthors array should have just one level (no nested arrays).

const allAuthors = [];

for (const { author } of books) {
  console.log(author);

  allAuthors.push(...(typeof author === 'string' ? [author] : author));
}

// Simpler way without for-of loop
// flatMap() method maps each element to a new array and then flattens the result into a single array.
//const allAuthors = books.flatMap(book => book.author);

console.log('All authors: ', allAuthors);

console.log(`--- Task 8.3 ---`);
// Use the for-of loop together with Array's entries() method to log each author from allAuthors to the console together with its index.
// Make the index start from 1, instead of 0.

for (const [index, author] of allAuthors.entries()) {
  console.log(`${index + 1}. ${author}`);
}

console.log(`----- Enhanced Object Literals -----`);

console.log(`--- Task 9.1 ---`);
// Below is the bookData array that contains other arrays.
// Each inner array consists of the property name (first element), and the value (second element).
// For example, in ['title', 'Computer Networking: A Top-Down Approach'], 'title' is the property name, and 'Computer Networking: A Top-Down Approach' is meant to be the value assigned to that property name.

// Using computed properties, fill the newBook object with the properties and values from the bookData array. The first one is done already.

const bookData = [
  ['title', 'Computer Networking: A Top-Down Approach'],
  ['author', ['James F. Kurose', 'Keith W. Ross']],
  ['publisher', 'Addison Wesley'],
];

// Do the rest
const newBook = {
  [bookData[0][0]]: bookData[0][1],
  [bookData[1][0]]: bookData[1][1],
  [bookData[2][0]]: bookData[2][1],
};

console.log('Original book data:', bookData);
console.log('New book:', newBook);

console.log(`--- Task 9.2 ---`);
// Below is the pages variable.
// Add it as a property of the newBook2 object.
// Use the shorter way.

const pages = 880;

const newBook2 = {
  title: 'The C Programming Language',
  author: ['Brian W. Kernighan', 'Dennis M. Ritchie'],
  pages, // adding property
};

console.log('New book 2:', newBook2);

console.log(`----- Optional Chaining (?.) -----`);

console.log(`--- Task 10.1 ---`);
// Write a function called getFirstKeyword that takes the book object as an argument. This function should return the first keyword from the book's keywords property (array) or undefined (if the keywords property doesn't exist).
// It shouldn't throw an error. Use optional chaining for that.

function getFirstKeyword(book) {
  console.log(book.keywords?.[0]);
}

getFirstKeyword(books[0]);
getFirstKeyword(newBook2); // from previous tasks

console.log(`----- Looping Objects: Object Keys, Values, and Entries -----`);

console.log(`--- Task 11.1 ---`);
// Below is the entries variable that stores an empty array. Use the for-of loop together with the Object.keys() method to loop over the thirdParty.goodreads property (array) of the first book object from the books array.
// For each key, push a new array that contains that key to the entries array.

// In the end, the entries array should be filled with arrays containing keys:

// [['rating'], ['ratingsCount'], ['reviewsCount'], ['fiveStartRatingCount'], ['oneStartRatingCount']]

const firstBookGoodreads = books[0].thirdParty.goodreads;
console.log('First book goodreads:', firstBookGoodreads);

const entries = [];

for (const key of Object.keys(firstBookGoodreads)) {
  entries.push([key]);
}

console.log('Arrays containing keys:', entries);

console.log(`--- Task 11.2 ---`);
// The Object.values() method returns an array, which means you can call the Array's entries() method on it,
// for example, Object.entries(books[0].thirdParty.goodreads).entries().
// The Array's entries() method returns [index, value] arrays for each element in the array.

// Use the for-of loop together with the Object.values() method and Array's entries() method to loop over thirdParty.goodreads property of the first book from the books array.

// Push each value to the appropriate inner array in the entries array (use index from entries()).

console.log(Object.values(books[0].thirdParty.goodreads));

for (const [index, value] of Object.values(firstBookGoodreads).entries()) {
  // console.log(index, value);

  entries[index].push(value);
}
console.log(entries);

console.log(`--- Task 11.3 ---`);
// Use the Object.entries() method on the thirdParty.goodreads property of the first book from the books array.
// Assign the returned value to the variable called entries2.

const entries2 = Object.entries(firstBookGoodreads);
console.log('Entries of first book goodreads:', entries2);

console.log(`--- Task 11.4 ---`);
// Log the entries and entries2 variables to the console, and compare them. They should look the same.

console.log('Entries:', entries);
console.log('Entries2:', entries2);
