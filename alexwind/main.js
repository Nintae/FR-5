const Todo = {
    task_1 : 'watch tv',
    task_2 : 'coding',
    task_3 : 'sleep',
};

const clone = {
    Question : 'How do u do?'
};
const validation = {
    login : 'number+string',
    password : 'string'    
};

for(let key in Todo) { // копируем данные из объекта Todo 
    clone[key] = Todo[key];
}


console.log(Object.assign(Todo, clone, validation)); // объединение скопированных объектов.

