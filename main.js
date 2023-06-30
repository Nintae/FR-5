console.log('----------------- WHILE ДО ТЕЛА ЦИКЛА --------------------');
let i = 1;
while (i < 20) {
    console.log(i)
    i = i + 1;
}

console.log('----------------- WHILE ПОСЛЕ ТЕЛА ЦИКЛА --------------------');
// Проверка условия после тела цикла
let b = 1;
do {
    console.log(b);
    b = b + 1;
} while (b < 20)

console.log('----------------- FOR --------------------');

for (c = 1; c < 20; c++) {
    console.log(c);
}

console.log('----------------- FOR (CONTINUE) --------------------');
for (d = 1; d < 20; d++) {
    if (d % 2 !== 0) continue;
    console.log(d);
}