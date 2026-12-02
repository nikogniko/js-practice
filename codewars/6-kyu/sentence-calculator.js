// Sentence Calculator

// Calculate the total score (sum of the individual character scores) of a sentence given the following score rules for each allowed group of characters:

// Lower case [a-z]: 'a'=1, 'b'=2, 'c'=3, ..., 'z'=26
// Upper case [A-Z]: 'A'=2, 'B'=4, 'C'=6, ..., 'Z'=52
// Digits [0-9] their numeric value: '0'=0, '1'=1, '2'=2, ..., '9'=9
// Other characters: 0 value

// Note: input will always be a string

function lettersToNumbers(s) {
  let score = 0;
  for (let i = 0; i < s.length; i++) {
    const asciiCode = s.charCodeAt(i);

    if (asciiCode >= 48 && asciiCode <= 57) {
      score += asciiCode - 48;
    } else if (asciiCode >= 65 && asciiCode <= 90) {
      score += (asciiCode - 64) * 2;
    } else if (asciiCode >= 97 && asciiCode <= 122) {
      score += asciiCode - 96;
    }
  }
  return score;
}

console.log(lettersToNumbers('I Love You')); // 170
console.log(lettersToNumbers('ILoveYou')); // 170
console.log(lettersToNumbers('ARE YOU HUNGRY?')); // 356
console.log(lettersToNumbers('oops, i did it again!')); // 152
console.log(lettersToNumbers('Give me 5!')); // 73
console.log(lettersToNumbers('Give me five!')); // 110
