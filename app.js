// // 1-masala
// function capitalizeWords(str) {
//   return str
//     .split(" ")
//     .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
//     .join(" ");
// }
// console.log(capitalizeWords("salom dunyo"));

// // 2-masala
// function toUpperNames(names) {
//   return names.map((n) => n.toUpperCase());
// }
// console.log(toUpperNames(["ali", "vali", "hasan"]));

// // 3-masala
// function countPositive(numbers) {
//   return numbers.filter((n) => n > 0).length;
// }
// console.log(countPositive([1, -3, 4, 0, 6])); // 3

// // 4-masala
// function removeSpaces(str) {
//   return str.trim().replaceAll(" ", "");
// }
// console.log(removeSpaces("  salom   dunyo  "));

// // 5-masala
// function hasEvenNumber(arr) {
//   return arr.some((n) => n % 2 === 0);
// }
// console.log(hasEvenNumber([1, 3, 5, 8]));

// // 6-masala
// function removeZeros(arr) {
//   return arr.filter((n) => n !== 0);
// }
// console.log(removeZeros([0, 1, 2, 0, 3]));

// // 7-masala
// function reverseWords(str) {
//   return str
//     .split(" ")
//     .map((w) => w.split("").reverse().join(""))
//     .join(" ");
// }
// console.log(reverseWords("salom dunyo"));

// // 8-masala
// function threeLetterWords(words) {
//   return words.filter((w) => w.length === 3);
// }
// console.log(threeLetterWords(["sal", "olma", "ko‘r", "bor"]));

// // 9-masala
// function doubleNumbers(numbers) {
//   return numbers.map((n) => n * 2);
// }
// console.log(doubleNumbers([1, 2, 3]));

// // 10-masala
// function splitChars(str) {
//   return str.split("");
// }
// console.log(splitChars("hello"));

// // 11-masala
// function onlyIntegers(arr) {
//   return arr.filter((n) => Number.isInteger(n));
// }
// console.log(onlyIntegers([1.5, 2, 3.1, 4]));

// // 12-masala
// function addIndex(arr) {
//   return arr.map((val, i) => val + i);
// }
// console.log(addIndex([10, 20, 30]));

// // 13-masala
// function countA(str) {
//   return str
//     .toLowerCase()
//     .split("")
//     .filter((ch) => ch === "a").length;
// }
// console.log(countA("Ananas")); // 3

// // 14-masala
// function getInitials(str) {
//   return str
//     .split(" ")
//     .map((w) => w[0])
//     .join("");
// }
// console.log(getInitials("Hello World From JS"));

// // 15-masala
// function flattenArray(arr) {
//   return arr.flat();
// }
// console.log(flattenArray([1, [2, 3], [4, 5]]));

// // 16-masala
// function onlyWords(arr) {
//   return arr.filter((str) => /^[a-zA-Z]+$/.test(str));
// }
// console.log(onlyWords(["hello", "123", "world!", "JS"]));

// // 17-masala
// function extractNumbers(str) {
//   return str
//     .split("")
//     .filter((ch) => !isNaN(ch) && ch !== " ")
//     .map(Number);
// }
// console.log(extractNumbers("ab1c3d2"));

// // 18-masala
// function specialReverse(str) {
//   let words = str.split(" ").map((w) => w.split("").reverse().join(""));
//   words[words.length - 1] = words[words.length - 1].toUpperCase();
//   return words;
// }
// console.log(specialReverse("salom dunyo js"));

// // 19-masala
// function flatMapExample(arr) {
//   return arr.flatMap((x) => (Array.isArray(x) ? x : [x]));
// }
// console.log(flatMapExample([1, [2, [3, 4]], 5]));

// // 20-masala
// function allNumbers(arr) {
//   return arr.every((val) => typeof val === "number");
// }
// console.log(allNumbers([1, 2, 3]))