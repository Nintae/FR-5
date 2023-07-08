let tasks = [
  "прогуляться по улице",
  "посмотреть кино",
  "прочитать книгу",
  "пойти на пробежку",
];

tasks.push("Приготовить ужин");

tasks.shift();

for (let task of tasks) {
  console.log(task);
}
