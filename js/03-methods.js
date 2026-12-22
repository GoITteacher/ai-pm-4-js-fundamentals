/*
 * Методи масиву
 *
 * - join
 * - split (Метод рядка)
 * - slice
 * - concat
 * - indexOf
 * - push/pop
 */

//!=========================================

//!=========================================
//~ Використання метода join()

// const arr = ['Js', 'C#', 'C++', 'NodeJs'];

// const message = `Я вивчав: ${arr.join(', ')}`;

// console.log(message);

//!=========================================
//~ Використання метода split()

// const message = 'Привіт, як твої справи?';
// const arr = message.split('и');
// console.log(arr);

//!=========================================
//~ Використання метода slice()

// const arr = [1, 2, 3, 45, 5, 6, 7, 7, 1];
// const copy = arr.slice(3, -2);

//!=========================================

//~ Використання метода concat()

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const arr3 = [7, 8, 9];

// const res = [].concat(arr3, arr2, arr3, arr1);

//!=========================================

//~ Використання метода indexOf()

// const arr = ['Ruslan', 'Roman', 'Anton', 'Yehor'];
// console.log(arr.indexOf('Valera'));

//!=========================================

//~ Використання методів push()/pop() та unshift()/shift()

// const arr = [1, 2, 3, 1, 5, 6];

// arr[0] = 'hEllo world';

// arr.push('The end');
// arr.pop();
// arr.pop();
// arr.pop();

// console.log(arr);

// arr.unshift(10);

// console.log(arr);
//!=========================================
// courses = ['HTML', 'CSS', 'JavaScript', 'React', 'NodeJS']

// phoneNumbers = '+380961111111,+380961111111,+380961111111,+380961111111'

// oldCourses = ['HTML', 'CSS']

// newCourses = ['JavaScript', 'React', 'NodeJS']

// courses = ['HTML', 'CSS', 'JavaScript', 'React', 'JavaScript', 'NodeJS']

// TODO: Об’єднайте назви курсів у рядок; розбийте рядок телефонів на масив; скопіюйте частину курсів, об’єднайте два масиви, знайдіть індекс курсу, додайте й видаліть елементи з обох кінців.
