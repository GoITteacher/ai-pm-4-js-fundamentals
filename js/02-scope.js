/*
 * - Глобальна область видимості
 * - Блочна область видимості
 * - Пошук за ланцюжком областей видимості
 */

//!=========================================

debugger;

const x = 100;

function test() {
  const x1 = 10;
  console.log(x1);

  if (true) {
    const x1 = 20;
    const x2 = 30;
    console.log(x1);
    console.log(x2);

    if (true) {
      const x2 = 40;
      const x3 = 50;

      console.log(x);
      console.log(x1);
      console.log(x2);
      console.log(x3);
    }
  }
}

function foo1() {
  const name = 'Vasya';
  console.log(name);
}

function foo2() {
  const name = 'Roman';
  console.log(name);
}

test();

//!=========================================
// TODO: Створіть глобальну, функціональну та блокову змінні. Передбачте доступність кожної з різних ділянок програми. Продемонструйте затінення імені.
