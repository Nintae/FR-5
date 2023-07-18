function createCounter() {
    let count = 0;
    return () => {
        count++;
        return count;
    }
}

let cntA = createCounter();
let cntB = createCounter();

console.log(cntA());
console.log(cntA());
console.log(cntB());
console.log(cntB());
console.log(cntB());
console.log(cntA());
console.log(cntA());
console.log(cntA());
console.log(cntA());
console.log(cntB());
