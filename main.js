// const phoneBook = {
//   list: {
//     "John": 123456789,
//   },
//   add(name, number) {
//     phoneBook.list[name] = number; // изменения ищите на этой строке
//   }
// };

//  // создадим копию книги
// const phoneBookCopy = Object.assign({}, phoneBook);
// // очистим список контактов
// phoneBookCopy.list = {}; 
// // list пуст
// console.log(phoneBookCopy); // { list: {}, add: [Function: add] } 

// // добавим новый контакт
// phoneBookCopy.add('Art', '123');
// // и увидим что он не добавился в phoneBookCopy
// console.log(phoneBookCopy); // { list: {}, add: [Function: add] }
// // он добавился в phoneBook
// console.log(phoneBook); // { list: { John: 123456789, Art: '123' }, add: [Function: add] } 



// function addRecord(key, value) { 
// 	this.list[key] = value; 
// }


// function addRecord(key, value) {
// 	this.list[key] = value;
// }

// addRecord('do something', 'open'); // Cannot set properties of undefined



// // function declaration
// function sum(a, b) {
// 	return a + b
// }
// sum(1, 2); // 3

// // стрелочная функция
// const sum = (a, b) => a + b; // можно не писать return для возврата значения 
// sum(1, 2); // 3


// const timestamp = () => console.log(new Date()); // new Date() - возвращает текущую дату и время
// timestamp();

// let sum = (a, b) => { // открывающая скобка
// 	if (!a || !b) {
// 		return undefiend;
// 	}
// 	return a + b; // фигурные скобки обязывают использовать return
// } // закрывающая скобка

// sum(1, 2); // 3
// sum(1); // undefined


// function sum(a, b) {
//   if (!a || !b) {
//     console.log("lox")
//   } else {
//   console.log("krytoy")
//   }
// }

// sum(1, 2)


// let sum = (a, b) => { // открывающая скобка
// 	if (!a || !b) {
// 		return undefined;
// 	}
// 	return a + b; // фигурные скобки обязывают использовать return
// } // закрывающая скобка

// sum(1, 2); // 3
// sum(1); // undefined



const todo = {
  list: {
  "create a new practice task": "In Progress", 
  "make a bed": "Done",
  "bake a pie": "In Progress", 
  "write a post": "Done",
  "to water flowers": "To Do",
  "do programming": "In Progress"
  }
};

let changeStatus = (task, status) => {
  if (task === "" || status === "") {
      console.log("Введите корректное значение")
  } else {
      todo.list[task] = status;
  }
};
let addTask = (task, status) => {
  if (task === "" || status === "") {
      console.log("Введите корректное значение")
  } else {
      todo.list[task] = status;
  }
};
let deleteTask = (task) => {
  if (task === "") {
      console.log("Введите корректное значение")
  } else {
      delete todo.list[task] ;
  }
};


const showList = () => {
  let a = false;
  for (const task in todo.list) {
      if (todo.list[task] === "To Do") {
          console.log(`${task}: ${todo.list[task]}`);
      }
  }
  for (const task in todo.list) {
      if (todo.list[task] === "In Progress"){
          console.log(`${task}: ${todo.list[task]}`)   
      }
  }
  for (const task in todo.list) {
      if (todo.list[task] === "Done"){
          console.log(`${task}: ${todo.list[task]}`)
          a = true
      }
  }
  if (a == false) {
      console.log("Nothing is Done")
  }
}


changeStatus("do programming", "Done") // меняет статус задачи
changeStatus("", "Done") // меняет статус задачи
addTask("have a walk", "To Do"); // добавляет новую задачу
deleteTask('write a post'); // удаляет задачу
showList();



