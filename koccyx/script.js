let tasks = [];

let task1 = 'do homework';
let task2 = 'have some lunch';
let task3 = 'do some painting';

tasks.push(task1);
tasks.unshift(task2);
tasks[2] = task3;
tasks.shift();

for (let item of tasks) {
    console.log(item);
}