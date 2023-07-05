let toDoList = ['поиграть в компуктер', 'сходить в зал', 'помыть машину', 'употребить 4000 калорий'];

const addArr = (task) => {
    for (let key of toDoList){
        if (key === task){
            console.log(key + "Такая задача уже существует");
            return;
        }
    }

    toDoList.push(task);
}

const delArr = (delTask) => {
    delAvail = false;
    for (let i = 0; i < toDoList.length; i++) {
        if (delTask === toDoList[i]) {
            toDoList.splice(i, 1);
            console.log(delTask + ' - удалена');
            return;
        } else {
            console.log(delTask + ' - такой задачи нет в списке, чтобы ее удалить');
            return;
        }
    }
    
}

const showArr = () => {
    console.log('\n');
    for (const task of toDoList) {
        console.log(task);
    }
    console.log('\n');
}

showArr(); 
addArr('сходить в зал');
addArr('Пойти в кино');
delArr('поиграть в компуктер');
delArr('пройти Strada');
delArr('помыть машину');
showArr();