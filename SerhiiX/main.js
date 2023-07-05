const tasks = ['Go to work', 'play to tennis', 'eat', 'sleep'];

tasks.push('change battery on phone');

console.log(tasks);

tasks.pop();
console.log(tasks);

tasks.shift();
console.log(tasks);

tasks.unshift('turn water');
console.log(tasks);

tasks.splice(2, 2);
console.log(tasks);

tasks.splice(2, 3, 'sport', 'hard work');
console.log(tasks);

for (const list of tasks) {
  console.log(list);
}
