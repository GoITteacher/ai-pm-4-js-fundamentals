/*
TODO: Напиши функцію getRectArea(dimensions) для обчислення площі прямокутника зі сторонами,
TODO: значення яких буде передано до параметра dimensions у вигляді рядка.
TODO: Значення гарантовано розділені пробілом.
*/

// 1) спліт
// 2) перетворення
// 3) множення

// function getRectArea(dimensions) {
//   const arr = dimensions.split(' ');

//   const w = Number(arr[0]);
//   const h = Number(arr[1]);

//   const area = w * h;
//   return area;
// }

// getRectArea('20 15');

//!=========================================
/*
TODO: Напиши функцію logItems(items), яка отримує масив та використовує цикл,
TODO: який для кожного елемента масиву буде виводити в консоль повідомлення у
TODO: форматі <номер елемента> - <значення елемента>. Нумерація елементів
TODO: повинна починатися з 1.
TODO:
TODO: Наприклад для першого елемента масиву ['Mango', 'Poly', 'Ajax'] з
TODO: індексом 0 буде виведено 1 - Mango, а для індексу 2 виведе 3 - Ajax.
*/

// function logItems(items) {
//   for (let i = 0; i < items.length; i++) {
//     console.log(`${i + 1}: ${items[i]}`);
//   }
// }

// logItems(['HTML', 'CSS', 'JavaScript', 'React', 'NodeJS']);

//!=========================================

/*
TODO: Напишіть функції для роботи з колекцією навчальних курсів courses:
TODO: addCourse(courseName) - додає курс в кінець колекції
TODO: removeCourse(courseName) - видаляє курс з колекції
TODO: updateCourse(oldName, newName) - змінює назву курса
*/

let courses = ['HTML', 'CSS', 'JavaScript', 'React', 'NodeJS'];

function addCourse(courseName) {
  courses.push(courseName);
}

function removeCourse(courseName) {
  const res = [];

  for (const item of courses) {
    if (item !== courseName) {
      res.push(item);
    }
  }

  courses = res;
}

function updateCourse(oldName, newName) {
  const index = courses.indexOf(oldName);

  if (index >= 0) {
    courses[index] = newName;
  }
}

// addCourse('C++');
// addCourse('C#');
// addCourse('Python');

// console.log(courses);

//!=========================================
