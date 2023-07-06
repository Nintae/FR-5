const EXAMPLE = [1, 11, -2, 3, -10, 4];

function testForEachMethod(count) {
  const arr = Array.from({ length: count }, (_, index) => index + 1);
  arr.forEach((number) => console.log(`Number is ${number}`));
}

function testFindMethod() {
  const arr = ["cat", "dog", "elephant", "tiger", "lion"];
  const findedStr = arr.find((str) => str.length >= 7);
  console.log(findedStr ?? "String is not found");
}

function testFilterMethod() {
  const filterValues = EXAMPLE.filter((num) => Math.sign(num) === -1);
  console.log(filterValues);
}

function testMapMethod() {
  const newMapArr = EXAMPLE.map((num) => Math.abs(num));
  console.log(newMapArr);
}

function testSortMethod() {
  const newSortArr = EXAMPLE.sort((a, b) => b - a);
  console.log(newSortArr);
}

// forEach
testForEachMethod(5);
testForEachMethod(10);

// find
testFindMethod();

// filter
testFilterMethod();

// map
testMapMethod();

// sort
testSortMethod();
