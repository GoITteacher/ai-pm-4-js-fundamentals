/*
 * - Function expression
 * - Псевдомасив arguments та Array.from
 */
//!=========================================

//~ Function declaration (Можна викликати до оголошення в коді)

// foo();

// function foo() {
//   console.log('Hello world');
// }

// foo();

//!=========================================
//~ Function expression (Викликати тільки після оголошення в коді)

// const x = 10 + 10;

// const y = 20 > 20;

// t();

// const t = function () {
//   console.log('Hello world');
// };

//!=========================================
//~ Псевдомасив arguments

// function foo() {
//   const args = Array.from(arguments);
//   let sum = 0;
//   for (const item of args) {
//     sum += item;
//   }
//   return sum;
// }

// console.log(foo(1, 2));
// console.log(foo(1, 2, 5, 6, 7, 7, 7));

//!=========================================

// console.log(Math.max(10, 20, 5, 1, 2, 3, 56, 12, 312, 34, 3, 132));

//!=========================================
/*
TODO: Напиши функцію add для складання довільної кількості аргументів (чисел)
*/

// function add() {
//   const args = Array.from(arguments);

//   let sum = 0;

//   for (const item of args) {
//     sum += item;
//   }

//   return sum;
// }

// const res = add(10, 20, 30, 40, 50, 60);
// console.log(res);

//!=========================================

/*
TODO: Створіть функцію calculateAverage(), яка приймає довільну кількість числових аргументів
TODO: та розраховує середнє арефметичне.
*/

// function calculateAverage() {
//   const args = Array.from(arguments);
//   let sum = 0;

//   for (const item of args) {
//     sum += item;
//   }

//   const avg = sum / args.length;
//   return avg;
// }

// const res = calculateAverage(90, 12, 53, 12);
// console.log(res);

//!=========================================

// TODO: Напишіть функцію суми довільної кількості чисел. Порівняйте arguments і rest-параметр. Перевірте виклик без аргументів.
