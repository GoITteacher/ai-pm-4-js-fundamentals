/*
 * - Стек викликів
 * - Порядок виконання
 */
//!=========================================

// function foo1() {
//   console.log('S1');
//   foo2();
//   console.log('E1');
// }

// function foo2() {
//   console.log('S2');
//   foo3();
//   console.log('E2');
// }

// function foo3() {
//   console.log('S3');
//   console.log(test);
//   console.log('E3');
// }

// foo1();

//!=========================================

// function foo(i) {
//   console.log(i);
//   foo(i + 1);
// }

// foo(0);

//!=========================================

// TODO: Створіть три функції, які викликають одна одну. Передбачте порядок повідомлень до та після вкладених викликів і намалюйте стек викликів.

// function sayHello() {
//   console.log('1) Hello world');
//   test();
//   console.log('2) Hello world');
// }

// function test() {
//   console.log('3) test');
//   foo();
//   console.log('4) test');
// }

// function foo() {
//   console.log('5) foo');
//   console.log('6) foo');
// }

// sayHello();
