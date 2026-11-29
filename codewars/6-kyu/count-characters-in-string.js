// The main idea is to count all the occurring characters in a string.
// If you have a string like aba, then the result should be {'a': 2, 'b': 1}.
// What if the string is empty? Then the result should be empty object literal, {}.

function count(string) {
  if (typeof string !== 'string') return {};

  const result = {};

  //   for (let i = 0; i < string.length; i++) {
  //     const char = string[i];
  //     result[char] = result[char] ? result[char] + 1 : 1;
  //   }

  for (const char of string) {
    result[char] = (result[char] || 0) + 1;
  }

  return result;
}

console.log(count('aba')); // { a: 2, b: 1 }
console.log(count('a')); // { a: 1 }
console.log(count('')); // {}
console.log(count('ABC')); // { A: 1, B: 1, C: 1 }
console.log(count('abdeDD')); // { a: 1, b: 1, d: 1, e: 1, D: 2 }
