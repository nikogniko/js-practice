// You are given an array (which will have a length of at least 3, but could be very large) containing integers.
// The array is either entirely comprised of odd integers or entirely comprised of even integers except for a single integer N.
// Write a method that takes the array as an argument and returns this "outlier" N.

// Examples
// [2, 4, 0, 100, 4, 11, 2602, 36] -->  11 (the only odd number)

// [160, 3, 1719, 19, 11, 13, -21] --> 160 (the only even number)

function findOutlier(integers) {
  let oddCount = 0,
    evenCount = 0,
    oddTemp = 0,
    evenTemp = 0;

  for (const int of integers) {
    if (int % 2 === 0) {
      evenCount++;
      evenTemp = int;
    } else {
      oddCount++;
      oddTemp = int;
    }

    // As soon as we have determined the majority and have 1 "extra" number — we immediately return it
    if (oddCount === 1 && evenCount >= 2) return oddTemp;
    if (evenCount === 1 && oddCount >= 2) return evenTemp;
  }
}

console.log(findOutlier([0, 1, 2])); // 1
console.log(findOutlier([1, 2, 3])); // 2
console.log(findOutlier([2, 6, 8, 10, 3])); // 3
console.log(findOutlier([0, 0, 3, 0, 0])); // 3
console.log(findOutlier([1, 1, 0, 1, 1])); // 0
