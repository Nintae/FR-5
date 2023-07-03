let a = Math.trunc(2.1 + 4.2);
console.log(a);

let b = 0.1 + 0.3;
console.log(b);
console.log(0.1 + 0.2);


let c = 10.32914;
console.log(c);
console.log(c.toFixed(16));


console.log(isNaN('str' / 2));  
console.log(isNaN(10 / 0));  

console.log(isFinite(10 / 0));


let num = 10;

console.log(isFinite('100'));
console.log(Number.isFinite('100'));

console.log(10321.e10);