function getAverage(marks){
    let sum = marks.reduce((total, elem) => total + elem);
    return Math.trunc(sum / marks.length);
}

console.log(getAverage([1,5,87,45,8,8]));