/*
 * Рядки
 *
 * - Конкатенація рядків
 * - Шаблонні рядки
 * - Довжина рядка
 * - Індексація елементів
 */

//!=========================================
// const city = 'Dnipro';
// const country = 'Ukraine';
// const address = city + ' ' + country;
// console.log(address);
//!=========================================

// const userName = prompt('Enter your name');
// const message = 'Hello ' + userName;
// console.log(message);

//!=========================================

// const userAge = 25;
// const userName = 'Vasya';
// const balance = 100;

// const userInfo = `Name: ${userName};
// Age: ${userAge};
// Balance: ${balance}`;

// console.log(userInfo);

//!=========================================

// const password = 'Hello';
// const passwordLen = password.length;

// console.log(passwordLen * 10);

//!=========================================

// const message = 'Hello world';

// const firstLetter = message[5];

// console.log(firstLetter);

//!=========================================
//TODO: Обʼєднайте два рядки в один і виведіть до консолі.

//~ Рішення через конкатенацію

// const firstName = 'Vasya';
// const lastName = 'Prokopenko';
// const fullName = firstName + lastName;

//~ Рішення через шаблоні рядки

// const fullName = `${firstName} ${lastName}`;

//!=========================================
/*
  TODO: Запросіть у користувача ім'я та прізвище і виведіть у консоль повідомлення:
  TODO: Hello <імʼя> <прізвище>, you are logged in.
*/

// const firstName = prompt('Firstname');
// const lastName = prompt('Lastname');

// const res = `Hello ${firstName} ${lastName}, you are logged in`;

// console.log(res);
//!=========================================
/*
TODO: Дізнайтесь довжину рядка message. 
TODO: Виведіть перший та останій символ рядка message.
*/

// const message = 'Hello world';
// const len = message.length;

// const firstLetter = message[0];
// const lastLetter = message[len - 1];

// console.log(lastLetter);
