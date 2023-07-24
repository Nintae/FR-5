// #6 Практика Code Wars 2 Задача

function getAverage(marks) {

  let Equal = 0;

for (let i = 0; i < marks.length; i++) {
  Equal = Equal + marks[i];     
}
let average = Equal / marks.length;
return Math.floor(average);
}